"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const ROTATION_MS = 4000;
const AD_IMAGES = [
  "/ads/광고1.jpg",
  "/ads/광고2.jpg",
  "/ads/광고3.png",
  "/ads/광고4.png"
];

export default function AdBanner() {
  const [index, setIndex] = useState(0);
  const router = useRouter();

  useEffect(() => {
    if (AD_IMAGES.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % AD_IMAGES.length);
    }, ROTATION_MS);

    return () => clearInterval(timer);
  }, []);

  const currentImage = AD_IMAGES[index] || "";
  const visualStyle = useMemo(
    () => (currentImage ? { backgroundImage: `url("${currentImage}")` } : undefined),
    [currentImage]
  );

  return (
    <section className="ad-banner" aria-label="프로모션 광고">
      <div className="ad-search" role="search">
        <span className="ad-search__icon" aria-hidden="true" />
        <input
          className="ad-search__input"
          type="search"
          placeholder="어떤 시술/병원을 찾으세요?"
          aria-label="검색"
          readOnly
          onClick={() => router.push("/search")}
          onFocus={() => router.push("/search")}
        />
      </div>
      <div className="ad-header">
        <span className="ad-tag">AD</span>
        <span className="ad-eyebrow">1월 시니어 안심 케어</span>
      </div>
      <h3 className="ad-title">백내장·임플란트 무료견적</h3>
      <p className="ad-desc">검증된 병원 견적을 한 번에 비교해 보세요.</p>
      <div className="ad-visual" style={visualStyle} aria-label="프로모션 이미지">
        <span className="ad-visual__count">
          {index + 1}/{AD_IMAGES.length}
        </span>
      </div>
      <div className="ad-footer">
        <span className="ad-meta">빠른 콜백 · 맞춤 추천</span>
        <Link href="/senior/quote" className="ad-cta">
          무료견적 받기
        </Link>
      </div>
    </section>
  );
}
