"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getCurrentUser, getMyPageData } from "../lib/api";
import { getAuthToken } from "../lib/auth";
import { QuoteSummary, ConsultSummary, AuthUser } from "../lib/types";

export default function MyPageView() {
  const [quotes, setQuotes] = useState<QuoteSummary[]>([]);
  const [consults, setConsults] = useState<ConsultSummary[]>([]);
  const [error, setError] = useState("");
  const [user, setUser] = useState<AuthUser | null>(null);
  const [activeView, setActiveView] = useState<"menu" | "quotes">("menu");

  const formatStatus = (status: string) => {
    if (status === "new") return "신규";
    if (status === "completed") return "연락 완료";
    if (status === "scheduled") return "예약 완료";
    return status;
  };

  const [isAuthed, setIsAuthed] = useState(false);

  useEffect(() => {
    const token = getAuthToken();
    if (!token) {
      setIsAuthed(false);
      setUser(null);
      return;
    }
    setIsAuthed(true);
    getCurrentUser()
      .then((data) => setUser(data))
      .catch(() => setUser(null));
    getMyPageData()
      .then((data) => {
        setQuotes(data.quotes);
        setConsults(data.consults);
      })
      .catch(() => {
        setError("내역을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.");
      });
  }, []);

  if (!isAuthed) {
    return (
      <div className="card form-shell">
        <h2>마이페이지</h2>
        <p className="note">로그인 후 내역을 확인할 수 있어요.</p>
        <Link href="/login" className="cta cta-primary" style={{ marginTop: "12px" }}>
          로그인하기
        </Link>
      </div>
    );
  }

  if (activeView === "quotes") {
    return (
      <div className="card mypage-card">
        <div className="mypage-detail">
          <button type="button" className="mypage-back" onClick={() => setActiveView("menu")}>
            ← 마이페이지
          </button>
          <h2>받은 견적</h2>
          <p className="note">최근 견적 요청을 확인하세요.</p>
          {error && <p className="error-text">{error}</p>}
          {quotes.length === 0 ? (
            <p className="note">접수된 견적이 아직 없습니다.</p>
          ) : (
            <div className="form-grid" style={{ marginTop: "12px" }}>
              {quotes.map((quote) => (
                <div key={quote.id} className="card" style={{ padding: "16px" }}>
                  <strong>{quote.treatment}</strong>
                  <p className="note">등록일: {quote.created_at}</p>
                  <Link className="note" href={`/senior/result/${quote.id}`}>
                    결과 보기
                  </Link>
                </div>
              ))}
            </div>
          )}
          <div className="mypage-consults">
            <h3>의료상담 내역</h3>
            {consults.length === 0 ? (
              <p className="note">상담 요청이 아직 없습니다.</p>
            ) : (
              <div className="form-grid" style={{ marginTop: "12px" }}>
                {consults.map((consult) => (
                  <div key={consult.id} className="card" style={{ padding: "16px" }}>
                    <strong>{formatStatus(consult.status)}</strong>
                    <p className="note">견적 #{consult.quote_request_id}</p>
                    <p className="note">등록일: {consult.created_at}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card mypage-card">
      <div className="mypage">
        <section className="mypage-header">
          <div>
            <h2 className="mypage-name">{user?.username || "회원"}</h2>
            <p className="note">{user?.email || "이메일 정보가 없습니다."}</p>
            <div className="mypage-meta">
              <span>리뷰 0</span>
              <span>도움이 되었어요 0</span>
              <span>사진 0</span>
            </div>
          </div>
          <div className="mypage-actions">
            <button type="button" className="mypage-icon" aria-label="알림">
              🔔
            </button>
            <button type="button" className="mypage-icon" aria-label="설정">
              ⚙️
            </button>
            <div className="mypage-avatar" aria-hidden="true">
              🐶
            </div>
          </div>
        </section>

        <div className="mypage-promo">
          <span className="mypage-promo__title">[기간한정] 스타벅스 100% 지급</span>
          <span className="mypage-promo__link">신청내역</span>
          <span className="mypage-arrow" aria-hidden="true">
            ›
          </span>
        </div>

        <div className="mypage-points">
          <span>포인트·기프트콘</span>
          <span className="mypage-points__value">8,000 P</span>
        </div>

        <ul className="mypage-menu">
          <li>
            <button type="button" className="mypage-menu__item">
              <span>신청/결제내역</span>
              <span className="mypage-arrow" aria-hidden="true">
                ›
              </span>
            </button>
          </li>
          <li>
            <button
              type="button"
              className="mypage-menu__item"
              onClick={() => setActiveView("quotes")}
            >
              <span>받은 견적</span>
              <span className="mypage-menu__meta">
                <span className="mypage-chip">견적서가 도착했어요</span>
                <span className="mypage-count">{quotes.length}</span>
                <span className="mypage-arrow" aria-hidden="true">
                  ›
                </span>
              </span>
            </button>
          </li>
          <li>
            <button type="button" className="mypage-menu__item">
              <span>나의 리뷰</span>
              <span className="mypage-menu__meta">
                <span className="mypage-chip">첫 리뷰 4,000P</span>
                <span className="mypage-arrow" aria-hidden="true">
                  ›
                </span>
              </span>
            </button>
          </li>
          <li>
            <button type="button" className="mypage-menu__item">
              <span>나의 Q&amp;A</span>
              <span className="mypage-arrow" aria-hidden="true">
                ›
              </span>
            </button>
          </li>
          <li>
            <button type="button" className="mypage-menu__item">
              <span>의료상담 내역</span>
              <span className="mypage-arrow" aria-hidden="true">
                ›
              </span>
            </button>
          </li>
          <li>
            <button type="button" className="mypage-menu__item">
              <span>진료내역</span>
              <span className="mypage-arrow" aria-hidden="true">
                ›
              </span>
            </button>
          </li>
          <li>
            <button type="button" className="mypage-menu__item">
              <span>관심 치료 설정</span>
              <span className="mypage-arrow" aria-hidden="true">
                ›
              </span>
            </button>
          </li>
          <li>
            <button type="button" className="mypage-menu__item">
              <span>찜한 상품/병원</span>
              <span className="mypage-arrow" aria-hidden="true">
                ›
              </span>
            </button>
          </li>
        </ul>

        <div className="mypage-support">
          <span>문의하기</span>
          <button type="button" className="mypage-support__cta">
            채널톡 문의
          </button>
        </div>
      </div>
    </div>
  );
}
