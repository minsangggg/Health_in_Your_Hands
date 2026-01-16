"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { requestId } from "../../../../lib/api";

export default function ForgotIdPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMessage("");
    if (!email.trim()) {
      setError("이메일을 입력해 주세요.");
      return;
    }
    setSubmitting(true);
    try {
      const response = await requestId({ email: email.trim() });
      setMessage(response.detail);
    } catch {
      setError("요청에 실패했어요. 다시 시도해 주세요.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="section">
      <div className="card form-shell">
        <h2>아이디 찾기</h2>
        <p className="note">가입한 이메일로 아이디 안내를 보내드립니다.</p>
        <form className="form-grid" style={{ marginTop: "18px" }} onSubmit={handleSubmit}>
          <label className="label" htmlFor="forgot-id-email">
            이메일
          </label>
          <input
            id="forgot-id-email"
            className="input"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="이메일을 입력해 주세요."
          />
          {error && <p className="error-text">{error}</p>}
          {message && <p className="note auth-message">{message}</p>}
          <div className="form-actions">
            <button type="submit" className="cta cta-primary" disabled={submitting}>
              {submitting ? "전송 중..." : "아이디 받기"}
            </button>
          </div>
        </form>
        <div className="auth-links">
          <Link href="/login">로그인으로 돌아가기</Link>
        </div>
      </div>
    </div>
  );
}
