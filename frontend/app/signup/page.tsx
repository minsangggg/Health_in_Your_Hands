"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { registerUser } from "../../lib/api";
import { setAuthToken } from "../../lib/auth";

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirm: ""
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (!form.username.trim() || !form.email.trim() || !form.password.trim()) {
      setError("모든 항목을 입력해 주세요.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("비밀번호가 일치하지 않습니다.");
      return;
    }
    setSubmitting(true);
    try {
      const response = await registerUser({
        username: form.username.trim(),
        email: form.email.trim(),
        password: form.password.trim()
      });
      setAuthToken(response.token);
      router.push("/");
    } catch (signupError) {
      setError("회원가입에 실패했어요. 입력값을 확인해 주세요.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="section">
      <div className="card form-shell">
        <h2>회원가입</h2>
        <p className="note">아이디와 이메일로 가입해 주세요.</p>
        <form className="form-grid" style={{ marginTop: "18px" }} onSubmit={handleSubmit}>
          <label className="label" htmlFor="signup-id">
            아이디
          </label>
          <input
            id="signup-id"
            className="input"
            type="text"
            value={form.username}
            onChange={(event) => setForm({ ...form, username: event.target.value })}
            placeholder="아이디를 입력해 주세요."
          />
          <label className="label" htmlFor="signup-email">
            이메일
          </label>
          <input
            id="signup-email"
            className="input"
            type="email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            placeholder="이메일을 입력해 주세요."
          />
          <label className="label" htmlFor="signup-password">
            비밀번호
          </label>
          <input
            id="signup-password"
            className="input"
            type="password"
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
            placeholder="비밀번호를 입력해 주세요."
          />
          <label className="label" htmlFor="signup-confirm">
            비밀번호 확인
          </label>
          <input
            id="signup-confirm"
            className="input"
            type="password"
            value={form.confirm}
            onChange={(event) => setForm({ ...form, confirm: event.target.value })}
            placeholder="비밀번호를 다시 입력해 주세요."
          />
          {error && <p className="error-text">{error}</p>}
          <div className="form-actions">
            <button type="submit" className="cta cta-primary" disabled={submitting}>
              {submitting ? "가입 중..." : "회원가입"}
            </button>
          </div>
        </form>
        <div className="auth-links">
          <Link href="/login">이미 계정이 있나요? 로그인</Link>
        </div>
      </div>
    </div>
  );
}
