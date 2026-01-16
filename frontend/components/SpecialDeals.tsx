"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const deals = [
  { label: "1월 라미네이트", theme: "sunrise" },
  { label: "종합 건강검진", theme: "violet" },
  { label: "대장/위 내시경", theme: "mint" },
  { label: "상·하복부 초음파", theme: "sky" },
  { label: "대상포진 예방접종", theme: "peach" },
  { label: "가다실9가 특가전", theme: "blue" },
  { label: "독감 예방접종", theme: "rose" },
  { label: "영양 수액 특가전", theme: "lavender" },
  { label: "스마일라식", theme: "sunrise" },
  { label: "투데이라식", theme: "violet" },
  { label: "라섹", theme: "mint" },
  { label: "스마일프로", theme: "sky" },
  { label: "렌즈삽입술", theme: "peach" },
  { label: "스마트라식", theme: "blue" },
  { label: "퍼스널아이즈", theme: "rose" },
  { label: "실크라식", theme: "lavender" },
  { label: "노안수술", theme: "sunrise" },
  { label: "임플란트 무료견적", theme: "violet" },
  { label: "크라운", theme: "mint" },
  { label: "레진", theme: "sky" },
  { label: "인레이", theme: "peach" },
  { label: "클리피씨 교정", theme: "blue" },
  { label: "투명교정", theme: "rose" },
  { label: "치아미백", theme: "lavender" }
];

const PAGE_SIZE = 8;

export default function SpecialDeals() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [activePage, setActivePage] = useState(0);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const snapTimeoutRef = useRef<number | null>(null);
  const pages = useMemo(() => {
    const nextPages = [];
    for (let index = 0; index < deals.length; index += PAGE_SIZE) {
      nextPages.push(deals.slice(index, index + PAGE_SIZE));
    }
    return nextPages;
  }, []);
  const totalPages = pages.length;

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const getPageWidth = () => {
      const styles = window.getComputedStyle(container);
      const gap = Number.parseFloat(styles.columnGap || "0");
      return container.clientWidth + (Number.isNaN(gap) ? 0 : gap);
    };

    const handleScroll = () => {
      const width = getPageWidth() || 1;
      const nextIndex = Math.round(container.scrollLeft / width);
      setActivePage(Math.min(Math.max(nextIndex, 0), totalPages - 1));

      if (snapTimeoutRef.current) {
        window.clearTimeout(snapTimeoutRef.current);
      }
      snapTimeoutRef.current = window.setTimeout(() => {
        const targetWidth = getPageWidth() || 1;
        const targetIndex = Math.round(container.scrollLeft / targetWidth);
        const targetLeft = targetIndex * targetWidth;
        if (Math.abs(container.scrollLeft - targetLeft) < 2) return;
        container.scrollTo({ left: targetLeft, behavior: "smooth" });
      }, 120);
    };

    handleScroll();
    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      container.removeEventListener("scroll", handleScroll);
      if (snapTimeoutRef.current) {
        window.clearTimeout(snapTimeoutRef.current);
      }
    };
  }, [totalPages]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const container = scrollRef.current;
    if (!container) return;
    isDraggingRef.current = true;
    setIsDragging(true);
    dragStartXRef.current = event.clientX;
    dragStartScrollRef.current = container.scrollLeft;
    container.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const container = scrollRef.current;
    if (!container) return;
    const delta = event.clientX - dragStartXRef.current;
    container.scrollLeft = dragStartScrollRef.current - delta;
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    const container = scrollRef.current;
    if (container && container.hasPointerCapture(event.pointerId)) {
      container.releasePointerCapture(event.pointerId);
    }
  };

  const handleDotClick = (pageIndex: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const styles = window.getComputedStyle(container);
    const gap = Number.parseFloat(styles.columnGap || "0");
    const width = container.clientWidth + (Number.isNaN(gap) ? 0 : gap);
    container.scrollTo({ left: width * pageIndex, behavior: "smooth" });
  };

  return (
    <section className="specials">
      <div className="specials-head">
        <h3>1월 특가전 🎁</h3>
      </div>
      <div
        className={`specials-scroll${isDragging ? " is-dragging" : ""}`}
        ref={scrollRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {pages.map((page, pageIndex) => (
          <div key={`page-${pageIndex}`} className="specials-page">
            {page.map((deal) => (
              <div key={deal.label} className={`special-card special-card--${deal.theme}`}>
                <span className="special-badge">%</span>
                <strong>{deal.label}</strong>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="specials-dots" aria-label="특가전 페이지">
        {Array.from({ length: totalPages }).map((_, index) => (
          <button
            key={`dot-${index}`}
            type="button"
            className={`specials-dot${activePage === index ? " specials-dot--active" : ""}`}
            aria-label={`${index + 1}번째 특가전`}
            onClick={() => handleDotClick(index)}
          />
        ))}
      </div>
    </section>
  );
}
