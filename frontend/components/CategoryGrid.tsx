"use client";

import { useMemo, useState } from "react";

type Badge = {
  label: string;
  variant: "discount" | "free" | "hot";
};

type Category = {
  label: string;
  icon: string;
  badge?: Badge;
};

const baseCategories: Category[] = [
  { label: "시력교정술 검진", icon: "🎁", badge: { label: "할인", variant: "discount" } },
  { label: "안과", icon: "👁️", badge: { label: "HOT", variant: "hot" } },
  { label: "치과", icon: "🦷", badge: { label: "HOT", variant: "hot" } },
  { label: "건강검진", icon: "➕", badge: { label: "HOT", variant: "hot" } },
  { label: "백내장 견적", icon: "🔎", badge: { label: "무료", variant: "free" } },
  { label: "피부과", icon: "✨" },
  { label: "성형외과", icon: "🙂" },
  { label: "더보기", icon: "⋯" }
];

const moreCategories: Category[] = [
  { label: "내과", icon: "🩺" },
  { label: "정형외과", icon: "🦴" },
  { label: "산부인과", icon: "🧸" },
  { label: "비뇨기과", icon: "🧪" },
  { label: "정신건강의학과", icon: "🧠" },
  { label: "한의원/한방병원", icon: "🍵" },
  { label: "외과", icon: "✂️" },
  { label: "가정의학과", icon: "➕" },
  { label: "이비인후과", icon: "👂" },
  { label: "소아과", icon: "🧸" },
  { label: "재활의학과", icon: "🦿" },
  { label: "마취통증의학과", icon: "💉" },
  { label: "신경외과", icon: "🧠" },
  { label: "영상의학과", icon: "🩻" }
];

export default function CategoryGrid() {
  const [expanded, setExpanded] = useState(false);
  const categories = useMemo(() => {
    if (expanded) {
      return [...baseCategories.slice(0, -1), ...moreCategories];
    }
    return baseCategories;
  }, [expanded]);

  return (
    <section className="categories">
      <div className="categories-grid">
        {categories.map((category) => (
          <button
            key={category.label}
            type="button"
            className={`category-card${category.label === "더보기" ? " category-card--more" : ""}`}
            onClick={() => {
              if (category.label === "더보기") {
                setExpanded(true);
              }
            }}
          >
            {category.badge ? (
              <span className={`category-badge category-badge--${category.badge.variant}`}>
                {category.badge.label}
              </span>
            ) : null}
            <span className="category-icon" aria-hidden="true">
              {category.icon}
            </span>
            <span className="category-label">{category.label}</span>
          </button>
        ))}
      </div>
      {expanded && (
        <button type="button" className="category-collapse" onClick={() => setExpanded(false)}>
          접기 ︿
        </button>
      )}
    </section>
  );
}
