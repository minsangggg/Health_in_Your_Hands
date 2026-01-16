"use client";

import BodyClass from "../../../components/BodyClass";
import Link from "next/link";
import { useMemo, useState } from "react";

const tabs = ["전체", "안과", "치과", "건강검진"];

const sections = [
  {
    id: "안과",
    items: [
      "1월 스마일라식",
      "1월 투데이라섹",
      "1월 라섹",
      "1월 스마일프로",
      "1월 렌즈삽입술",
      "1월 스마트라식",
      "1월 퍼스널아이즈"
    ]
  },
  {
    id: "치과",
    items: ["1월 라미네이트", "1월 임플란트", "1월 치아교정"]
  },
  {
    id: "건강검진",
    items: ["1월 종합검진", "1월 시니어검진"]
  }
];

export default function SeniorSpecialsPage() {
  const [activeTab, setActiveTab] = useState("전체");
  const visibleSections = useMemo(() => {
    if (activeTab === "전체") {
      return sections;
    }
    return sections.filter((section) => section.id === activeTab);
  }, [activeTab]);

  return (
    <div className="specials-root">
      <BodyClass className="page-specials" />
      <section className="section specials-page">
        <div className="specials-header">
          <Link href="/senior" className="specials-back" aria-label="뒤로가기">
            ←
          </Link>
          <h1 className="specials-title">모두닥 특가전</h1>
          <span className="specials-spacer" aria-hidden="true" />
        </div>

        <div className="specials-tabs" role="tablist" aria-label="특가전 카테고리">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              className={`specials-tab ${activeTab === tab ? "is-active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {visibleSections.map((section) => (
          <div key={section.id} className="specials-section">
            <h2 className="specials-category">{section.id}</h2>
            <div className="specials-list">
              {section.items.map((item) => (
                <div key={item} className="specials-item">
                  <div className="specials-time">
                    <span className="specials-time__icon" aria-hidden="true" />
                    종료까지 17일 00:40:58
                  </div>
                  <div className="specials-card">
                    <strong>{item}</strong>
                    <span>{item} 입장하기 &gt;</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
