export function getOrCreateUserKey(): string {
  if (typeof window === "undefined") return "local";
  const existing = window.localStorage.getItem("user_key");
  if (existing) return existing;
  const key = `user_${Math.random().toString(36).slice(2, 8)}`;
  window.localStorage.setItem("user_key", key);
  return key;
}
