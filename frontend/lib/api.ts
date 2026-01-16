import {
  QuoteResponse,
  QuoteResultsResponse,
  MyPageData,
  QnaQuestion,
  Review,
  AuthResponse,
  AuthUser
} from "./types";
import { getAuthToken } from "./auth";
import {
  mockCreateQuoteRequest,
  mockGetQuoteResults,
  mockGetMyPage,
  mockCreateConsultRequest,
  mockGetQnaQuestions,
  mockCreateQnaQuestion,
  mockGetReviews,
  mockCreateReview,
  mockRegisterUser,
  mockLoginUser,
  mockGetCurrentUser,
  mockRequestId,
  mockRequestPasswordReset,
  mockResetPassword
} from "./mocks";

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "";
const useMocks = process.env.NEXT_PUBLIC_USE_MOCKS === "1" || baseUrl.length === 0;

export async function createQuoteRequest(payload: {
  user_key: string;
  treatment_id: number;
  age_group: string;
  activity_level: string;
  preferred_region: string;
}): Promise<QuoteResponse> {
  if (useMocks) {
    return mockCreateQuoteRequest(payload);
  }

  const response = await fetch(`${baseUrl}/api/quotes/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Failed to create quote");
  }

  return response.json();
}

export async function getQuoteResults(quoteId: string): Promise<QuoteResultsResponse> {
  if (useMocks) {
    return mockGetQuoteResults(Number(quoteId));
  }

  const response = await fetch(`${baseUrl}/api/quotes/${quoteId}/results/`, {
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error("Failed to fetch results");
  }

  return response.json();
}

export async function createConsultRequest(payload: {
  user_key: string;
  quote_request_id: number;
  phone: string;
  callback_time: string;
}): Promise<{ id: number; status: string; created_at: string }> {
  if (useMocks) {
    return mockCreateConsultRequest(payload);
  }

  const response = await fetch(`${baseUrl}/api/consults/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Failed to create consult");
  }

  return response.json();
}

export async function getMyPageData(): Promise<MyPageData> {
  if (useMocks) {
    return mockGetMyPage();
  }

  const userKey = typeof window === "undefined" ? "" : localStorage.getItem("user_key") || "";
  const response = await fetch(`${baseUrl}/api/mypage/${userKey}/`, {
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error("Failed to fetch mypage");
  }

  return response.json();
}

export async function getQnaQuestions(): Promise<QnaQuestion[]> {
  if (useMocks) {
    return mockGetQnaQuestions();
  }

  const response = await fetch(`${baseUrl}/api/qna/questions/`, {
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error("Failed to fetch questions");
  }

  return response.json();
}

export async function createQnaQuestion(payload: {
  user_key: string;
  category: string;
  title: string;
  body: string;
}): Promise<QnaQuestion> {
  if (useMocks) {
    return mockCreateQnaQuestion(payload);
  }

  const response = await fetch(`${baseUrl}/api/qna/questions/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Failed to create question");
  }

  return response.json();
}

export async function getReviews(): Promise<Review[]> {
  if (useMocks) {
    return mockGetReviews();
  }

  const response = await fetch(`${baseUrl}/api/reviews/`, {
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error("Failed to fetch reviews");
  }

  return response.json();
}

export async function createReview(payload: {
  user_key: string;
  category: string;
  hospital_name: string;
  title: string;
  body: string;
  rating: number;
  receipt_image: File;
}): Promise<Review> {
  if (useMocks) {
    return mockCreateReview(payload);
  }

  const formData = new FormData();
  formData.append("user_key", payload.user_key);
  formData.append("category", payload.category);
  formData.append("hospital_name", payload.hospital_name);
  formData.append("title", payload.title);
  formData.append("body", payload.body);
  formData.append("rating", String(payload.rating));
  formData.append("receipt_image", payload.receipt_image);

  const response = await fetch(`${baseUrl}/api/reviews/`, {
    method: "POST",
    body: formData
  });

  if (!response.ok) {
    throw new Error("Failed to create review");
  }

  return response.json();
}

export async function registerUser(payload: {
  username: string;
  email: string;
  password: string;
}): Promise<AuthResponse> {
  if (useMocks) {
    return mockRegisterUser(payload);
  }

  const response = await fetch(`${baseUrl}/api/auth/register/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Failed to register");
  }

  return response.json();
}

export async function loginUser(payload: {
  username: string;
  password: string;
}): Promise<AuthResponse> {
  if (useMocks) {
    return mockLoginUser(payload);
  }

  const response = await fetch(`${baseUrl}/api/auth/login/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Failed to login");
  }

  return response.json();
}

export async function getCurrentUser(): Promise<AuthUser> {
  if (useMocks) {
    return mockGetCurrentUser();
  }

  const token = getAuthToken();
  const response = await fetch(`${baseUrl}/api/auth/me/`, {
    headers: token ? { Authorization: `Token ${token}` } : undefined
  });

  if (!response.ok) {
    throw new Error("Failed to fetch user");
  }

  return response.json();
}

export async function requestId(payload: { email: string }): Promise<{ detail: string }> {
  if (useMocks) {
    return mockRequestId(payload);
  }

  const response = await fetch(`${baseUrl}/api/auth/forgot-id/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Failed to request id");
  }

  return response.json();
}

export async function requestPasswordReset(payload: {
  username: string;
  email: string;
}): Promise<{ detail: string }> {
  if (useMocks) {
    return mockRequestPasswordReset(payload);
  }

  const response = await fetch(`${baseUrl}/api/auth/forgot-password/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Failed to request reset");
  }

  return response.json();
}

export async function resetPassword(payload: {
  token: string;
  new_password: string;
}): Promise<{ detail: string }> {
  if (useMocks) {
    return mockResetPassword(payload);
  }

  const response = await fetch(`${baseUrl}/api/auth/reset-password/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Failed to reset password");
  }

  return response.json();
}
