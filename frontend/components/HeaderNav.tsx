"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getCurrentUser } from "../lib/api";
import { clearAuthToken, getAuthToken } from "../lib/auth";

export default function HeaderNav() {
  const pathname = usePathname();
  const isDealsPage = pathname.startsWith("/senior/deals");
  const [username, setUsername] = useState<string | null>(null);
  const [isAuthed, setIsAuthed] = useState(false);

  useEffect(() => {
    const token = getAuthToken();
    if (!token) {
      setIsAuthed(false);
      setUsername(null);
      return;
    }
    setIsAuthed(true);
    getCurrentUser()
      .then((user) => setUsername(user.username))
      .catch(() => setUsername(null));
  }, [pathname]);

  const handleLogout = () => {
    clearAuthToken();
    setIsAuthed(false);
    setUsername(null);
  };

  return (
    <header className="header">
      <div className="container header-inner">
        <div className="brand">
          <Link href="/" className="brand-badge-link" aria-label="홈으로 이동">
            <div className="brand-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" role="img" aria-hidden="true">
                <path d="M4 11.5L12 4l8 7.5" />
                <path d="M6.5 10.5V20h11V10.5" />
              </svg>
            </div>
          </Link>
          {isDealsPage ? <span className="brand-title">할인몰</span> : <span>메디픽</span>}
        </div>
        <nav className="nav">
          {username && <span className="nav-welcome">{username}님 환영합니다</span>}
          {isAuthed ? (
            <button type="button" className="nav-logout" onClick={handleLogout}>
              로그아웃
            </button>
          ) : (
            <Link href="/login" className="nav-profile" aria-label="로그인">
              <span className="nav-profile__icon" aria-hidden="true" />
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
