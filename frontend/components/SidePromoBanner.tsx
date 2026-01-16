"use client";

import { usePathname } from "next/navigation";
import FeedBanner from "./FeedBanner";

const visiblePaths = [
  "/senior/deals",
  "/senior/consult",
  "/senior/review",
  "/senior/mypage",
  "/senior/specials",
  "/login"
];

export default function SidePromoBanner() {
  const pathname = usePathname();
  const shouldShow = visiblePaths.some((path) => pathname.startsWith(path));

  if (!shouldShow) return null;

  return (
    <div className="promo-frame__side">
      <FeedBanner />
    </div>
  );
}
