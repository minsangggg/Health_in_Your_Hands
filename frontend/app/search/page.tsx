"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

const RECENT_KEY = "recent_searches";
const MAX_RECENT = 6;

const popularKeywords = [
  "스마일라식",
  "라섹",
  "임플란트",
  "백내장",
  "치아미백",
  "렌즈삽입술",
  "라미네이트",
  "건강검진",
  "가다실9가",
  "독감 예방접종"
];

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const raw = window.localStorage.getItem(RECENT_KEY);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        setRecent(parsed);
      }
    } catch {
      setRecent([]);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(RECENT_KEY, JSON.stringify(recent));
  }, [recent]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setRecent((prev) => {
      const next = [trimmed, ...prev.filter((item) => item !== trimmed)].slice(0, MAX_RECENT);
      return next;
    });
    setQuery("");
  };

  const popularRows = useMemo(() => {
    const left = popularKeywords.slice(0, 5);
    const right = popularKeywords.slice(5, 10);
    return { left, right };
  }, []);

  return (
    <div className="section search-page">
      <div className="search-hero">
        <img src="/ads/검색창광고1.png" alt="검색창 프로모션" />
      </div>
      <div className="search-input-row">
        <form className="search-input" onSubmit={handleSubmit}>
          <span className="search-input__icon" aria-hidden="true" />
          <input
            type="search"
            placeholder="어떤 시술/병원을 찾으세요?"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="검색어 입력"
            autoFocus
          />
        </form>
        <Link href="/" className="search-cancel">
          취소
        </Link>
      </div>

      <section className="search-section">
        <div className="search-section__head">
          <h3>최근 검색어</h3>
          {recent.length > 0 && (
            <button
              type="button"
              className="search-clear"
              onClick={() => setRecent([])}
            >
              전체 삭제
            </button>
          )}
        </div>
        <div className="search-chips">
          {recent.length === 0 && <span className="note">최근 검색어가 없습니다.</span>}
          {recent.map((item) => (
            <button
              key={item}
              type="button"
              className="search-chip"
              onClick={() => setQuery(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <section className="search-section">
        <div className="search-section__head">
          <h3>인기 검색어</h3>
          <span className="note">업데이트 기준: 오늘</span>
        </div>
        <div className="search-rank">
          <div className="search-rank__col">
            {popularRows.left.map((item, index) => (
              <div key={item} className="search-rank__item">
                <span className="search-rank__index">{index + 1}</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div className="search-rank__col">
            {popularRows.right.map((item, index) => (
              <div key={item} className="search-rank__item">
                <span className="search-rank__index">{index + 6}</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
