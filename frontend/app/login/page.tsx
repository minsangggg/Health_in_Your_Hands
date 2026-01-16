"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { loginUser } from "../../lib/api";
import { setAuthToken } from "../../lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (!form.username.trim() || !form.password.trim()) {
      setError("아이디와 비밀번호를 입력해 주세요.");
      return;
    }
    setSubmitting(true);
    try {
      const response = await loginUser({
        username: form.username.trim(),
        password: form.password.trim()
      });
      setAuthToken(response.token);
      router.push("/");
    } catch {
      setError("아이디 또는 비밀번호를 확인해 주세요.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="section">
      <div className="card form-shell">
        <h2>로그인</h2>
        <p className="note">아이디로 로그인해 주세요.</p>
        <form className="form-grid" style={{ marginTop: "18px" }} onSubmit={handleSubmit}>
          <label className="label" htmlFor="login-id">
            아이디
          </label>
          <input
            id="login-id"
            className="input"
            type="text"
            value={form.username}
            onChange={(event) => setForm({ ...form, username: event.target.value })}
            placeholder="아이디를 입력해 주세요."
          />
          <label className="label" htmlFor="login-password">
            비밀번호
          </label>
          <input
            id="login-password"
            className="input"
            type="password"
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
            placeholder="비밀번호를 입력해 주세요."
          />
          {error && <p className="error-text">{error}</p>}
          <div className="form-actions">
            <button type="submit" className="cta cta-primary" disabled={submitting}>
              {submitting ? "로그인 중..." : "로그인"}
            </button>
          </div>
        </form>
        <div className="auth-links">
          <Link href="/signup">회원가입</Link>
          <Link href="/account/forgot-id">아이디 찾기</Link>
          <Link href="/account/forgot-password">비밀번호 찾기</Link>
        </div>
      </div>
    </div>
  );
}
