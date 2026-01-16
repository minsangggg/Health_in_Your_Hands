"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { requestPasswordReset } from "../../../../lib/api";

export default function ForgotPasswordPage() {
  const [form, setForm] = useState({ username: "", email: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMessage("");
    if (!form.username.trim() || !form.email.trim()) {
      setError("아이디와 이메일을 입력해 주세요.");
      return;
    }
    setSubmitting(true);
    try {
      const response = await requestPasswordReset({
        username: form.username.trim(),
        email: form.email.trim()
      });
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
        <h2>비밀번호 찾기</h2>
        <p className="note">이메일로 재설정 토큰을 보내드립니다.</p>
        <form className="form-grid" style={{ marginTop: "18px" }} onSubmit={handleSubmit}>
          <label className="label" htmlFor="forgot-password-id">
            아이디
          </label>
          <input
            id="forgot-password-id"
            className="input"
            type="text"
            value={form.username}
            onChange={(event) => setForm({ ...form, username: event.target.value })}
            placeholder="아이디를 입력해 주세요."
          />
          <label className="label" htmlFor="forgot-password-email">
            이메일
          </label>
          <input
            id="forgot-password-email"
            className="input"
            type="email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            placeholder="이메일을 입력해 주세요."
          />
          {error && <p className="error-text">{error}</p>}
          {message && <p className="note auth-message">{message}</p>}
          <div className="form-actions">
            <button type="submit" className="cta cta-primary" disabled={submitting}>
              {submitting ? "전송 중..." : "재설정 요청"}
            </button>
          </div>
        </form>
        <div className="auth-links">
          <Link href="/account/reset-password">재설정 토큰 입력하기</Link>
          <Link href="/login">로그인으로 돌아가기</Link>
        </div>
      </div>
    </div>
  );
}
