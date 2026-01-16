"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { resetPassword } from "../../../../lib/api";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [form, setForm] = useState({ token: "", password: "", confirm: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMessage("");
    if (!form.token.trim() || !form.password.trim()) {
      setError("토큰과 새 비밀번호를 입력해 주세요.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("비밀번호가 일치하지 않습니다.");
      return;
    }
    setSubmitting(true);
    try {
      const response = await resetPassword({
        token: form.token.trim(),
        new_password: form.password.trim()
      });
      setMessage(response.detail);
      router.push("/login");
    } catch {
      setError("재설정에 실패했어요. 토큰을 확인해 주세요.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="section">
      <div className="card form-shell">
        <h2>비밀번호 재설정</h2>
        <p className="note">이메일로 받은 토큰을 입력해 주세요.</p>
        <form className="form-grid" style={{ marginTop: "18px" }} onSubmit={handleSubmit}>
          <label className="label" htmlFor="reset-token">
            재설정 토큰
          </label>
          <input
            id="reset-token"
            className="input"
            type="text"
            value={form.token}
            onChange={(event) => setForm({ ...form, token: event.target.value })}
            placeholder="토큰을 입력해 주세요."
          />
          <label className="label" htmlFor="reset-password">
            새 비밀번호
          </label>
          <input
            id="reset-password"
            className="input"
            type="password"
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
            placeholder="새 비밀번호를 입력해 주세요."
          />
          <label className="label" htmlFor="reset-confirm">
            새 비밀번호 확인
          </label>
          <input
            id="reset-confirm"
            className="input"
            type="password"
            value={form.confirm}
            onChange={(event) => setForm({ ...form, confirm: event.target.value })}
            placeholder="새 비밀번호를 다시 입력해 주세요."
          />
          {error && <p className="error-text">{error}</p>}
          {message && <p className="note auth-message">{message}</p>}
          <div className="form-actions">
            <button type="submit" className="cta cta-primary" disabled={submitting}>
              {submitting ? "변경 중..." : "비밀번호 변경"}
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
