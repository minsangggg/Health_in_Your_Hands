"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { getAuthToken } from "../lib/auth";

const items = [
  { href: "/", label: "홈", icon: "H" },
  { href: "/senior/deals", label: "할인몰", icon: "D" },
  { href: "/senior/consult", label: "의료상담/정보", icon: "Q" },
  { href: "/senior/review", label: "리뷰작성", icon: "R" },
  { href: "/senior/mypage", label: "마이페이지", icon: "M" }
];

export default function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav className="bottom-nav" aria-label="하단 내비게이션">
      <div className="bottom-nav-inner">
        {items.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/" || pathname === "/senior"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`bottom-item ${active ? "active" : ""}`}
              onClick={(event) => {
                if (item.href !== "/senior/mypage") return;
                const token = getAuthToken();
                if (token) return;
                event.preventDefault();
                router.push("/login");
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
