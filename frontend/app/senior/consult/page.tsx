"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent
} from "react";
import { createQnaQuestion, getQnaQuestions } from "../../../lib/api";
import { getOrCreateUserKey } from "../../../lib/storage";
import type { QnaQuestion } from "../../../lib/types";

const categories = ["전체", "안과", "치과", "피부과", "성형외과", "한의원", "비뇨기", "기타"];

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

export default function ConsultPage() {
  const [activeTab, setActiveTab] = useState<"consult" | "info">("consult");
  const [activeCategory, setActiveCategory] = useState("전체");
  const [questions, setQuestions] = useState<QnaQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    title: "",
    body: "",
    category: "안과"
  });

  const chipRef = useRef<HTMLDivElement | null>(null);
  const dragState = useRef({ isDown: false, startX: 0, scrollLeft: 0 });
  const [chipDragging, setChipDragging] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setLoadError("");
    getQnaQuestions()
      .then((data) => {
        if (!isMounted) return;
        setQuestions(data);
      })
      .catch(() => {
        if (!isMounted) return;
        setLoadError("질문 목록을 불러오지 못했어요.");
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
    if (activeCategory !== "전체") {
      setForm((prev) => ({ ...prev, category: activeCategory }));
    }
  }, [activeCategory]);

  const filteredQuestions = useMemo(() => {
    if (activeCategory === "전체") return questions;
    return questions.filter((question) => question.category === activeCategory);
  }, [questions, activeCategory]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError("");
    const title = form.title.trim();
    const body = form.body.trim();
    if (!title || !body) {
      setSubmitError("제목과 내용을 입력해 주세요.");
      return;
    }

    setSubmitting(true);
    try {
      const userKey = getOrCreateUserKey();
      const category = form.category || (activeCategory === "전체" ? "기타" : activeCategory);
      const created = await createQnaQuestion({
        user_key: userKey,
        category,
        title,
        body
      });
      setQuestions((prev) => [created, ...prev]);
      setForm((prev) => ({ ...prev, title: "", body: "" }));
    } catch {
      setSubmitError("질문 등록에 실패했어요. 잠시 후 다시 시도해 주세요.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleChipMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    if (!chipRef.current) return;
    event.preventDefault();
    dragState.current.isDown = true;
    dragState.current.startX = event.pageX;
    dragState.current.scrollLeft = chipRef.current.scrollLeft;
    setChipDragging(true);
  };

  const handleChipMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!dragState.current.isDown || !chipRef.current) return;
    const walk = event.pageX - dragState.current.startX;
    chipRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const handleChipMouseUp = () => {
    dragState.current.isDown = false;
    setChipDragging(false);
  };

  return (
    <div className="section consult-page">
      <div className="consult-tabs">
        <button
          type="button"
          className={`consult-tab ${activeTab === "consult" ? "active" : ""}`}
          onClick={() => setActiveTab("consult")}
        >
          의료상담
        </button>
        <button
          type="button"
          className={`consult-tab ${activeTab === "info" ? "active" : ""}`}
          onClick={() => setActiveTab("info")}
        >
          가격·의료정보
        </button>
      </div>

      {activeTab === "consult" ? (
        <>
          <section className="consult-hero">
            <div>
              <p className="consult-hero__title">의사가 직접 답변드려요!</p>
              <p className="consult-hero__desc">무엇이든 편하게 물어보세요.</p>
            </div>
            <div className="consult-hero__icons">Q&A</div>
          </section>

          <form className="card consult-ask" onSubmit={handleSubmit}>
            <div>
              <p className="consult-ask__title">시술/수술 고민사항이 있으신가요?</p>
              <p className="consult-ask__desc">궁금한 사항을 질문해 주세요!</p>
            </div>
            <div className="consult-ask__fields">
              <label htmlFor="consult-category">카테고리</label>
              <select
                id="consult-category"
                className="select"
                value={form.category}
                onChange={(event) => setForm((prev) => ({ ...prev, category: event.target.value }))}
              >
                {categories
                  .filter((category) => category !== "전체")
                  .map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
              </select>
              <label htmlFor="consult-title">제목</label>
              <input
                id="consult-title"
                className="input"
                type="text"
                placeholder="궁금한 내용을 한 줄로 적어주세요."
                value={form.title}
                onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
              />
              <label htmlFor="consult-body">내용</label>
              <textarea
                id="consult-body"
                className="input consult-textarea"
                placeholder="상담 내용을 자세히 적어주세요."
                value={form.body}
                onChange={(event) => setForm((prev) => ({ ...prev, body: event.target.value }))}
              />
            </div>
            {submitError && <p className="error-text">{submitError}</p>}
            <button className="consult-ask__cta" type="submit" disabled={submitting}>
              {submitting ? "등록 중..." : "질문하기"}
            </button>
          </form>

          <section className="consult-feed">
            <div className="consult-feed__head">
              <h3>피드</h3>
              <span className="consult-sort">최신순</span>
            </div>
            <div
              ref={chipRef}
              className={`consult-chips ${chipDragging ? "is-dragging" : ""}`}
              onMouseDown={handleChipMouseDown}
              onMouseMove={handleChipMouseMove}
              onMouseUp={handleChipMouseUp}
              onMouseLeave={handleChipMouseUp}
            >
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`consult-chip ${activeCategory === category ? "active" : ""}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            {loading && <p className="note">질문을 불러오는 중입니다...</p>}
            {loadError && <p className="note">{loadError}</p>}

            <div className="consult-list">
              {filteredQuestions.map((question) => {
                const firstAnswer = question.answers[0];
                return (
                  <article key={question.id} className="card consult-card">
                    <span className="consult-tag">{question.category}</span>
                    <h4 className="consult-title">{question.title}</h4>
                    <p className="consult-body">{question.body}</p>
                    <div className="consult-meta">
                      <span>답변 {question.answer_count}</span>
                      <span>·</span>
                      <span>{formatRelative(question.created_at)}</span>
                    </div>
                    {firstAnswer && (
                      <div className="consult-answer">
                        <span className="consult-answer__label">의사 답변</span>
                        <p className="consult-body">{firstAnswer.body}</p>
                        <span className="consult-answer__meta">
                          {firstAnswer.doctor_name} · {formatRelative(firstAnswer.created_at)}
                        </span>
                      </div>
                    )}
                  </article>
                );
              })}
              {!loading && filteredQuestions.length === 0 && (
                <p className="note">해당 카테고리에 등록된 질문이 없어요.</p>
              )}
            </div>
          </section>
        </>
      ) : (
        <div className="card consult-info">
          가격·의료정보 콘텐츠를 준비 중입니다.
        </div>
      )}
    </div>
  );
}
