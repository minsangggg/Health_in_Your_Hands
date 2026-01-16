"use client";

import BodyClass from "../../../components/BodyClass";
import { useMemo, useState } from "react";

const tabs = [
  {
    id: "employee",
    label: "직원",
    heroEyebrow: "오직 메디픽에서만 받을 수 있는 직원 할인",
    heroTitle: "직원 할인몰",
    searchPlaceholder: "내 회사 찾기"
  },
  {
    id: "student",
    label: "대학생",
    heroEyebrow: "캠퍼스 제휴로 제공되는 대학생 혜택",
    heroTitle: "대학생 할인몰",
    searchPlaceholder: "학교 찾기"
  }
];

const categories = [
  { label: "안과", icon: "👁️" },
  { label: "치과", icon: "🦷" },
  { label: "건강검진", icon: "🩺" },
  { label: "피부과", icon: "✨" },
  { label: "성형외과", icon: "💉" }
];

const filters = ["전체", "시력교정술 검진", "스마일라식", "렌즈삽입술", "라식", "라섹"];

const deals = [
  {
    id: 1,
    hospital: "클리어서울안과의원",
    rating: 9.7,
    reviews: 524,
    region: "서울 서초구 서초4동",
    category: "안과",
    service: "렌즈삽입술",
    tag: "1월 렌즈삽입술",
    title: "렌즈삽입술",
    priceRange: "4,500,000원 ~ 6,500,000원",
    memberRange: "3,900,000원 ~ 5,700,000원",
    memberPrice: "389만원"
  },
  {
    id: 2,
    hospital: "강남브랜드안과의원 강남점",
    rating: 9.8,
    reviews: 2549,
    region: "서울 서초구 반포1동",
    category: "안과",
    service: "스마일라식",
    tag: "1월 스마일라식",
    title: "투데이라섹",
    priceRange: "3,000,000원 ~ 3,800,000원",
    memberRange: "2,300,000원 ~ 2,900,000원",
    memberPrice: "230만원"
  }
];

const logos = ["SAMSUNG", "SK", "HYUNDAI", "LG", "NAVER", "kakao", "coupang"];

export default function SeniorDealsPage() {
  const [activeTab, setActiveTab] = useState("employee");
  const [activeCategory, setActiveCategory] = useState("안과");
  const [activeFilter, setActiveFilter] = useState("전체");

  const tabInfo = tabs.find((tab) => tab.id === activeTab) || tabs[0];
  const visibleDeals = useMemo(() => {
    return deals.filter((deal) => {
      const matchesCategory =
        activeCategory === "전체" ? true : deal.category === activeCategory;
      const matchesFilter =
        activeFilter === "전체" ? true : deal.service === activeFilter;
      return matchesCategory && matchesFilter;
    });
  }, [activeCategory, activeFilter]);

  return (
    <>
      <BodyClass className="page-deals" />
      <div className="section deal-mall">
        <div className="deal-mall__tabs" role="tablist" aria-label="할인몰 유형">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`deal-mall__tab ${activeTab === tab.id ? "is-active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

      <div className="deal-mall__promo">
        <span className="deal-mall__badge">기간한정</span>
        <span>2026년도 수능 수험생 할인몰 바로가기</span>
        <span className="deal-mall__arrow" aria-hidden="true">
          ›
        </span>
      </div>

      <section className="deal-mall__hero">
        <div className="deal-mall__hero-card">
          <div>
            <span className="deal-mall__hero-eyebrow">{tabInfo.heroEyebrow}</span>
            <h3 className="deal-mall__hero-title">
              국내 기업/기관/단체 <strong>{tabInfo.heroTitle}</strong>
            </h3>
            <div className="deal-mall__search">
              <span className="deal-mall__search-icon" aria-hidden="true" />
              <input type="search" placeholder={tabInfo.searchPlaceholder} />
            </div>
            <p className="deal-mall__hero-meta">
              184개 병원 · 누적 가입자수 178,939명
            </p>
          </div>
          <div className="deal-mall__hero-figure" aria-hidden="true" />
        </div>
      </section>

      <div className="deal-mall__logos" aria-label="제휴 기업">
        {logos.map((logo) => (
          <span key={logo} className="deal-mall__logo">
            {logo}
          </span>
        ))}
      </div>

      <div className="deal-mall__categories" aria-label="카테고리">
        {categories.map((category) => (
          <button
            key={category.label}
            type="button"
            className={`deal-mall__category ${
              activeCategory === category.label ? "is-active" : ""
            }`}
            onClick={() => setActiveCategory(category.label)}
          >
            <span className="deal-mall__category-icon" aria-hidden="true">
              {category.icon}
            </span>
            {category.label}
          </button>
        ))}
      </div>

      <div className="deal-mall__filters" aria-label="필터">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`deal-mall__filter ${activeFilter === filter ? "is-active" : ""}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="deal-mall__summary">
        <span>제휴병원 총 {visibleDeals.length}개</span>
        <span>방문 많은 순</span>
      </div>

      <div className="deal-mall__list">
        {visibleDeals.map((deal, index) => (
          <article key={deal.id} className="deal-mall__deal">
            <div className="deal-mall__deal-head">
              ✓ 한 달간 할인몰을 통해 {index === 0 ? "282" : "165"}명이 방문했어요!
            </div>
            <div className="deal-mall__hospital">
              <div className="deal-mall__hospital-thumb">
                {deal.hospital.slice(0, 1)}
              </div>
              <div>
                <div className="deal-mall__hospital-name">{deal.hospital}</div>
                <div className="deal-mall__hospital-meta">
                  ★ {deal.rating} ({deal.reviews}) · {deal.region}
                </div>
              </div>
            </div>
            <div className="deal-mall__deal-card">
              <div className="deal-mall__deal-tag">{deal.tag}</div>
              <h4>{deal.title}</h4>
              <div className="deal-mall__prices">
                <div>
                  <span>정상가격</span>
                  <strong>{deal.priceRange}</strong>
                </div>
                <div>
                  <span>일반회원가격</span>
                  <strong>{deal.memberRange}</strong>
                </div>
                <div className="deal-mall__price-highlight">
                  <span>{deal.tag}</span>
                  <strong>{deal.memberPrice}</strong>
                </div>
              </div>
              <button type="button" className="deal-mall__cta">
                내 회사 할인가 보러가기
              </button>
            </div>
          </article>
        ))}
        {visibleDeals.length === 0 && (
          <p className="note">선택한 조건에 맞는 할인몰이 없습니다.</p>
        )}
      </div>

        <button type="button" className="deal-mall__more">
          더보기
        </button>
      </div>
    </>
  );
}
