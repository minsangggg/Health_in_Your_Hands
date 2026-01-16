"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { createReview, getReviews } from "../../../lib/api";
import { getOrCreateUserKey } from "../../../lib/storage";
import type { Review } from "../../../lib/types";

const categories = ["안과", "치과", "피부과", "성형외과", "한의원", "비뇨기", "기타"];

function formatRelative(dateString: string) {
  const diff = Date.now() - new Date(dateString).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "방금 전";
  if (minutes < 60) return `${minutes}분 전`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}시간 전`;
  const days = Math.floor(hours / 24);
  return `${days}일 전`;
}

export default function ReviewPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    category: "안과",
    hospitalName: "",
    title: "",
    body: "",
    rating: 5
  });
  const [receiptFile, setReceiptFile] = useState<File | null>(null);

  const previewUrl = useMemo(() => {
    if (!receiptFile) return "";
    return URL.createObjectURL(receiptFile);
  }, [receiptFile]);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setLoadError("");
    getReviews()
      .then((data) => {
        if (!isMounted) return;
        setReviews(data);
      })
      .catch(() => {
        if (!isMounted) return;
        setLoadError("리뷰 목록을 불러오지 못했어요.");
      })
      .finally(() => {
        if (!isMounted) return;
        setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError("");
    if (!receiptFile) {
      setSubmitError("영수증 또는 결제내역 이미지를 첨부해 주세요.");
      return;
    }
    if (!form.hospitalName.trim() || !form.title.trim() || !form.body.trim()) {
      setSubmitError("병원명, 제목, 내용을 모두 입력해 주세요.");
      return;
    }

    setSubmitting(true);
    try {
      const userKey = getOrCreateUserKey();
      const created = await createReview({
        user_key: userKey,
        category: form.category,
        hospital_name: form.hospitalName.trim(),
        title: form.title.trim(),
        body: form.body.trim(),
        rating: form.rating,
        receipt_image: receiptFile
      });
      setReviews((prev) => [created, ...prev]);
      setForm((prev) => ({ ...prev, hospitalName: "", title: "", body: "", rating: 5 }));
      setReceiptFile(null);
    } catch {
      setSubmitError("리뷰 등록에 실패했어요. 잠시 후 다시 시도해 주세요.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="section review-page">
      <form className="card review-form" onSubmit={handleSubmit}>
        <h2>리뷰 작성</h2>
        <p className="note">영수증/결제내역 이미지를 첨부해야 등록할 수 있어요.</p>

        <div className="review-fields">
          <label className="label" htmlFor="review-category">
            카테고리
          </label>
          <select
            id="review-category"
            className="select"
            value={form.category}
            onChange={(event) => setForm((prev) => ({ ...prev, category: event.target.value }))}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <label className="label" htmlFor="review-hospital">
            병원명
          </label>
          <input
            id="review-hospital"
            className="input"
            type="text"
            value={form.hospitalName}
            onChange={(event) => setForm((prev) => ({ ...prev, hospitalName: event.target.value }))}
            placeholder="방문한 병원을 입력해 주세요."
          />

          <label className="label" htmlFor="review-title">
            제목
          </label>
          <input
            id="review-title"
            className="input"
            type="text"
            value={form.title}
            onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
            placeholder="리뷰 제목을 입력해 주세요."
          />

          <label className="label" htmlFor="review-body">
            내용
          </label>
          <textarea
            id="review-body"
            className="input review-textarea"
            value={form.body}
            onChange={(event) => setForm((prev) => ({ ...prev, body: event.target.value }))}
            placeholder="경험을 자세히 적어주세요."
          />

          <label className="label">평점</label>
          <div className="review-rating">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                className={`review-rating__pill ${form.rating === value ? "active" : ""}`}
                onClick={() => setForm((prev) => ({ ...prev, rating: value }))}
              >
                {value}
              </button>
            ))}
          </div>

          <label className="label" htmlFor="review-receipt">
            영수증/결제내역 인증
          </label>
          <input
            id="review-receipt"
            className="input"
            type="file"
            accept="image/*"
            onChange={(event) => setReceiptFile(event.target.files?.[0] || null)}
          />
          {previewUrl && (
            <div className="review-preview">
              <img src={previewUrl} alt="영수증 미리보기" />
            </div>
          )}
        </div>

        {submitError && <p className="error-text">{submitError}</p>}

        <button className="review-submit" type="submit" disabled={submitting}>
          {submitting ? "등록 중..." : "리뷰 등록"}
        </button>
      </form>

      <section className="review-list">
        <div className="review-list__head">
          <h3>리뷰</h3>
          <span className="note">최신순</span>
        </div>

        {loading && <p className="note">리뷰를 불러오는 중입니다...</p>}
        {loadError && <p className="note">{loadError}</p>}

        {!loading &&
          reviews.map((review) => (
            <article key={review.id} className="card review-card">
              <div className="review-card__meta">
                <span className="review-tag">{review.category}</span>
                <span className="note">{formatRelative(review.created_at)}</span>
              </div>
              <h4>{review.title}</h4>
              <p className="note">{review.hospital_name}</p>
              <p className="review-body">{review.body}</p>
              <div className="review-card__footer">
                <span className="review-rating__score">평점 {review.rating}</span>
                <span className="review-receipt">인증 완료</span>
              </div>
              {review.receipt_image_url && (
                <div className="review-thumb">
                  <img src={review.receipt_image_url} alt="영수증 인증" />
                </div>
              )}
            </article>
          ))}

        {!loading && reviews.length === 0 && (
          <p className="note">아직 등록된 리뷰가 없어요.</p>
        )}
      </section>
    </div>
  );
}
