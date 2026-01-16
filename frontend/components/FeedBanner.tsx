"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

const COUNTDOWN_DAYS = 7;
const MS_IN_SECOND = 1000;
const MS_IN_MINUTE = 60 * MS_IN_SECOND;
const MS_IN_HOUR = 60 * MS_IN_MINUTE;
const MS_IN_DAY = 24 * MS_IN_HOUR;
const COUNTDOWN_MS = COUNTDOWN_DAYS * MS_IN_DAY;
const END_TIME_KEY = "senior_promo_end_time";

const items = [
  {
    title: "백내장 기본 검사",
    hospital: "밝은김안과",
    price: "216만원",
    rating: "★ 4.8",
    thumb: "/왼쪽배너대표이미지1.jpg"
  },
  {
    title: "라식/라섹",
    hospital: "비앤빛안과",
    price: "217만원",
    rating: "★ 4.7",
    thumb: "/왼쪽배너대표이미지2.jpg"
  },
  {
    title: "시술 패키지",
    hospital: "더이쁨풀의원",
    price: "218만원",
    rating: "★ 4.6",
    thumb: "/왼쪽배너대표이미지3.jpg"
  }
];

export default function FeedBanner() {
  const [endTime, setEndTime] = useState<number | null>(null);
  const [remaining, setRemaining] = useState(COUNTDOWN_MS);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const now = Date.now();
    const stored = window.localStorage.getItem(END_TIME_KEY);
    const storedTime = stored ? Number(stored) : NaN;
    const nextEndTime =
      Number.isFinite(storedTime) && storedTime > now ? storedTime : now + COUNTDOWN_MS;

    window.localStorage.setItem(END_TIME_KEY, String(nextEndTime));
    setEndTime(nextEndTime);
    setRemaining(Math.max(nextEndTime - now, 0));
  }, []);

  useEffect(() => {
    if (!endTime) return;
    const timer = setInterval(() => {
      setRemaining(() => {
        const next = Math.max(endTime - Date.now(), 0);
        if (next === 0) {
          clearInterval(timer);
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [endTime]);

  const timeLabel = useMemo(() => {
    const totalSeconds = Math.floor(remaining / MS_IN_SECOND);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const paddedHours = String(hours).padStart(2, "0");
    const paddedMinutes = String(minutes).padStart(2, "0");
    const paddedSeconds = String(seconds).padStart(2, "0");
    return `종료까지 ${days}일 ${paddedHours}:${paddedMinutes}:${paddedSeconds}`;
  }, [remaining]);

  return (
    <section className="banner-card feed-banner">
      
      <div className="banner-list">
        {items.map((item) => {
          const slug = encodeURIComponent(item.hospital);
          return (
            <Link
              key={`${item.title}-${item.hospital}`}
              href={`/senior/hospitals/${slug}`}
              className="banner-item banner-item--link"
            >
              <div className="banner-thumb">
                <img src={item.thumb} alt="" loading="lazy" />
              </div>
              <div className="banner-info">
                <div className="banner-item-title">{item.title}</div>
                <div className="banner-item-meta">
                  {item.hospital} · {item.rating}
                </div>
              </div>
              <div className="banner-price">{item.price}</div>
            </Link>
          );
        })}
      </div>
      <div className="feed-banner__meta">
        <span className="feed-banner__title">1월 시니어 케어 특가</span>
        <span className="feed-banner__time">{timeLabel}</span>
      </div>
    </section>
  );
}
