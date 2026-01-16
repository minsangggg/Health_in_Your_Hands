import {
  QuoteResponse,
  QuoteResultsResponse,
  MyPageData,
  QnaQuestion,
  Review,
  AuthResponse,
  AuthUser
} from "./types";

const STORAGE_KEY = "senior_user_store";

type StoredQuote = {
  id: number;
  treatment: string;
  treatment_id: number;
  preferred_region: string;
  created_at: string;
};

type StoredConsult = {
  id: number;
  quote_request_id: number;
  status: string;
  created_at: string;
};

type StoredAnswer = {
  id: number;
  doctor_name: string;
  body: string;
  created_at: string;
};

type StoredQuestion = {
  id: number;
  user_key: string;
  category: string;
  title: string;
  body: string;
  created_at: string;
  answers: StoredAnswer[];
};

type StoredReview = {
  id: number;
  user_key: string;
  category: string;
  hospital_name: string;
  title: string;
  body: string;
  rating: number;
  receipt_image_url: string;
  created_at: string;
};

type StoredUser = {
  username: string;
  email: string;
  password: string;
};

type StoredAuthSession = {
  token: string;
  username: string;
};

type UserStore = {
  user_key: string;
  quotes: StoredQuote[];
  consults: StoredConsult[];
  questions: StoredQuestion[];
  reviews: StoredReview[];
  users: StoredUser[];
  auth: StoredAuthSession | null;
};

const hospitals = [
  {
    id: 1,
    name: "한빛안과",
    region: "강남",
    rating: 4.8,
    review_count: 320,
    quote_count: 1800,
    cataract: [1200000, 1800000],
    implant: [900000, 1400000]
  },
  {
    id: 2,
    name: "서울스마일치과",
    region: "송파",
    rating: 4.7,
    review_count: 280,
    quote_count: 1400,
    cataract: [1150000, 1750000],
    implant: [880000, 1350000]
  },
  {
    id: 3,
    name: "메이플시니어클리닉",
    region: "마포",
    rating: 4.6,
    review_count: 210,
    quote_count: 980,
    cataract: [1050000, 1600000],
    implant: [920000, 1500000]
  },
  {
    id: 4,
    name: "블루리버안과",
    region: "분당",
    rating: 4.5,
    review_count: 190,
    quote_count: 860,
    cataract: [980000, 1500000],
    implant: [840000, 1280000]
  },
  {
    id: 5,
    name: "실버브릿지치과",
    region: "강남",
    rating: 4.4,
    review_count: 160,
    quote_count: 820,
    cataract: [1100000, 1650000],
    implant: [930000, 1420000]
  },
  {
    id: 6,
    name: "하모니의원",
    region: "인천",
    rating: 4.3,
    review_count: 150,
    quote_count: 760,
    cataract: [1020000, 1580000],
    implant: [860000, 1290000]
  },
  {
    id: 7,
    name: "시티라이트안과",
    region: "강남",
    rating: 4.7,
    review_count: 305,
    quote_count: 1500,
    cataract: [1250000, 1820000],
    implant: [910000, 1380000]
  },
  {
    id: 8,
    name: "그린라인치과",
    region: "마포",
    rating: 4.2,
    review_count: 140,
    quote_count: 720,
    cataract: [990000, 1520000],
    implant: [820000, 1260000]
  },
  {
    id: 9,
    name: "골든에이지센터",
    region: "송파",
    rating: 4.6,
    review_count: 260,
    quote_count: 1200,
    cataract: [1120000, 1700000],
    implant: [900000, 1360000]
  },
  {
    id: 10,
    name: "모닝스타치과",
    region: "분당",
    rating: 4.5,
    review_count: 200,
    quote_count: 900,
    cataract: [1010000, 1550000],
    implant: [870000, 1320000]
  }
];

const now = Date.now();
const seedQuestions: StoredQuestion[] = [
  {
    id: 1,
    user_key: "seed",
    category: "안과",
    title: "스마일 라식 고민입니다",
    body: "라섹을 추천받았는데 스마일 라식을 고려 중이에요. 차이가 클까요?",
    created_at: new Date(now - 1000 * 60 * 40).toISOString(),
    answers: [
      {
        id: 1,
        doctor_name: "김안과 전문의",
        body: "각막 두께와 생활 패턴을 고려해 결정하는 것이 좋습니다. 검사 결과를 기반으로 상담받아보세요.",
        created_at: new Date(now - 1000 * 60 * 20).toISOString()
      }
    ]
  },
  {
    id: 2,
    user_key: "seed",
    category: "치과",
    title: "임플란트 통증이 걱정돼요",
    body: "시술 과정의 통증과 회복 기간이 어느 정도인지 궁금합니다.",
    created_at: new Date(now - 1000 * 60 * 90).toISOString(),
    answers: [
      {
        id: 2,
        doctor_name: "박치과 전문의",
        body: "통증은 개인차가 있지만 보통 2~3일이 가장 불편합니다. 처방약으로 충분히 조절됩니다.",
        created_at: new Date(now - 1000 * 60 * 60).toISOString()
      }
    ]
  },
  {
    id: 3,
    user_key: "seed",
    category: "피부과",
    title: "기미 레이저 후 관리법",
    body: "레이저 시술 후 주의사항과 재방문 주기가 궁금해요.",
    created_at: new Date(now - 1000 * 60 * 150).toISOString(),
    answers: []
  }
];

const seedReviews: StoredReview[] = [
  {
    id: 1,
    user_key: "seed",
    category: "안과",
    hospital_name: "한빛안과",
    title: "검진이 친절했어요",
    body: "검사 과정이 체계적이고 설명이 자세해서 안심됐습니다.",
    rating: 5,
    receipt_image_url: "",
    created_at: new Date(now - 1000 * 60 * 180).toISOString()
  },
  {
    id: 2,
    user_key: "seed",
    category: "치과",
    hospital_name: "서울스마일치과",
    title: "임플란트 상담 후기",
    body: "상담 후 치료 계획을 구체적으로 들을 수 있었어요.",
    rating: 4,
    receipt_image_url: "",
    created_at: new Date(now - 1000 * 60 * 300).toISOString()
  }
];

const seedUsers: StoredUser[] = [
  { username: "demo", email: "demo@example.com", password: "password123" }
];

function cloneSeedQuestions(): StoredQuestion[] {
  return seedQuestions.map((question) => ({
    ...question,
    answers: question.answers.map((answer) => ({ ...answer }))
  }));
}

function cloneSeedReviews(): StoredReview[] {
  return seedReviews.map((review) => ({ ...review }));
}

function cloneSeedUsers(): StoredUser[] {
  return seedUsers.map((user) => ({ ...user }));
}

function loadStore(): UserStore {
  const emptyStore: UserStore = {
    user_key: "local",
    quotes: [],
    consults: [],
    questions: cloneSeedQuestions(),
    reviews: cloneSeedReviews(),
    users: cloneSeedUsers(),
    auth: null
  };

  if (typeof window === "undefined") {
    return emptyStore;
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return emptyStore;
  }

  try {
    const parsed = JSON.parse(raw) as UserStore;
    return {
      user_key: parsed.user_key || "local",
      quotes: parsed.quotes || [],
      consults: parsed.consults || [],
      questions: parsed.questions && parsed.questions.length > 0 ? parsed.questions : cloneSeedQuestions(),
      reviews: parsed.reviews && parsed.reviews.length > 0 ? parsed.reviews : cloneSeedReviews(),
      users: parsed.users && parsed.users.length > 0 ? parsed.users : cloneSeedUsers(),
      auth: parsed.auth || null
    };
  } catch {
    return emptyStore;
  }
}

function saveStore(store: UserStore) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function mockCreateQuoteRequest(payload: {
  user_key: string;
  treatment_id: number;
  age_group: string;
  activity_level: string;
  preferred_region: string;
}): QuoteResponse {
  const id = Date.now();
  const treatmentName = payload.treatment_id === 2 ? "임플란트" : "백내장";
  const createdAt = new Date().toISOString();
  const store = loadStore();
  store.user_key = payload.user_key;
  store.quotes.push({
    id,
    treatment: treatmentName,
    treatment_id: payload.treatment_id,
    preferred_region: payload.preferred_region,
    created_at: createdAt
  });
  saveStore(store);

  return {
    id,
    user_key: payload.user_key,
    treatment: { id: payload.treatment_id, name: treatmentName },
    age_group: payload.age_group,
    activity_level: payload.activity_level,
    preferred_region: payload.preferred_region,
    created_at: createdAt
  };
}

export function mockGetQuoteResults(quoteId: number): QuoteResultsResponse {
  const store = loadStore();
  const quote = store.quotes.find((item) => item.id === quoteId);
  const treatmentKey = quote?.treatment_id === 2 ? "implant" : "cataract";
  const preferredRegion = quote?.preferred_region || "강남";

  const primary = hospitals.filter((hospital) => hospital.region === preferredRegion);
  const secondary = hospitals.filter((hospital) => hospital.region !== preferredRegion);
  const selected = [...primary, ...secondary].slice(0, 8);

  const sorted = selected.sort((a, b) => {
    if (a.quote_count !== b.quote_count) return b.quote_count - a.quote_count;
    if (a.rating !== b.rating) return b.rating - a.rating;
    return b.review_count - a.review_count;
  });

  const results = sorted.map((hospital) => ({
    hospital_id: hospital.id,
    hospital_name: hospital.name,
    region: hospital.region,
    rating: hospital.rating,
    review_count: hospital.review_count,
    quote_count: hospital.quote_count,
    price_min: hospital[treatmentKey][0],
    price_max: hospital[treatmentKey][1],
    notes: "기본 검사 및 상담 포함"
  }));

  return { quote_id: quoteId, results };
}

export function mockCreateConsultRequest(payload: {
  user_key: string;
  quote_request_id: number;
  phone: string;
  callback_time: string;
}): { id: number; status: string; created_at: string } {
  const store = loadStore();
  const id = Date.now();
  const createdAt = new Date().toISOString();
  store.consults.push({
    id,
    quote_request_id: payload.quote_request_id,
    status: "new",
    created_at: createdAt
  });
  saveStore(store);
  return { id, status: "new", created_at: createdAt };
}

export function mockGetMyPage(): MyPageData {
  const store = loadStore();
  return {
    user_key: store.user_key,
    quotes: store.quotes.map((quote) => ({
      id: quote.id,
      treatment: quote.treatment,
      created_at: quote.created_at
    })),
    consults: store.consults
  };
}

function toQnaQuestion(question: StoredQuestion): QnaQuestion {
  return {
    id: question.id,
    category: question.category,
    title: question.title,
    body: question.body,
    created_at: question.created_at,
    answer_count: question.answers.length,
    answers: question.answers.map((answer) => ({
      id: answer.id,
      doctor_name: answer.doctor_name,
      body: answer.body,
      created_at: answer.created_at
    }))
  };
}

export function mockGetQnaQuestions(): QnaQuestion[] {
  const store = loadStore();
  return [...store.questions]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .map(toQnaQuestion);
}

export function mockCreateQnaQuestion(payload: {
  user_key: string;
  category: string;
  title: string;
  body: string;
}): QnaQuestion {
  const store = loadStore();
  const id = Date.now();
  const createdAt = new Date().toISOString();
  const question: StoredQuestion = {
    id,
    user_key: payload.user_key,
    category: payload.category,
    title: payload.title,
    body: payload.body,
    created_at: createdAt,
    answers: []
  };
  store.questions.unshift(question);
  saveStore(store);
  return toQnaQuestion(question);
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

function toReview(review: StoredReview): Review {
  return {
    id: review.id,
    category: review.category,
    hospital_name: review.hospital_name,
    title: review.title,
    body: review.body,
    rating: review.rating,
    receipt_image_url: review.receipt_image_url,
    created_at: review.created_at
  };
}

export async function mockGetReviews(): Promise<Review[]> {
  const store = loadStore();
  return [...store.reviews]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .map(toReview);
}

export async function mockCreateReview(payload: {
  user_key: string;
  category: string;
  hospital_name: string;
  title: string;
  body: string;
  rating: number;
  receipt_image: File;
}): Promise<Review> {
  const store = loadStore();
  const id = Date.now();
  const createdAt = new Date().toISOString();
  const receiptImageUrl = payload.receipt_image
    ? await fileToDataUrl(payload.receipt_image)
    : "";
  const review: StoredReview = {
    id,
    user_key: payload.user_key,
    category: payload.category,
    hospital_name: payload.hospital_name,
    title: payload.title,
    body: payload.body,
    rating: payload.rating,
    receipt_image_url: receiptImageUrl,
    created_at: createdAt
  };
  store.reviews.unshift(review);
  saveStore(store);
  return toReview(review);
}

function generateToken() {
  return Math.random().toString(36).slice(2);
}

export function mockRegisterUser(payload: {
  username: string;
  email: string;
  password: string;
}): AuthResponse {
  const store = loadStore();
  if (store.users.some((user) => user.username === payload.username)) {
    throw new Error("이미 사용 중인 아이디입니다.");
  }
  if (store.users.some((user) => user.email === payload.email)) {
    throw new Error("이미 사용 중인 이메일입니다.");
  }
  store.users.push({
    username: payload.username,
    email: payload.email,
    password: payload.password
  });
  const token = generateToken();
  store.auth = { token, username: payload.username };
  saveStore(store);
  return { token, user: { username: payload.username, email: payload.email } };
}

export function mockLoginUser(payload: {
  username: string;
  password: string;
}): AuthResponse {
  const store = loadStore();
  const user = store.users.find(
    (item) => item.username === payload.username && item.password === payload.password
  );
  if (!user) {
    throw new Error("아이디 또는 비밀번호를 확인해 주세요.");
  }
  const token = generateToken();
  store.auth = { token, username: user.username };
  saveStore(store);
  return { token, user: { username: user.username, email: user.email } };
}

export function mockGetCurrentUser(): AuthUser {
  const store = loadStore();
  if (!store.auth) {
    throw new Error("로그인이 필요합니다.");
  }
  const user = store.users.find((item) => item.username === store.auth?.username);
  if (!user) {
    throw new Error("사용자를 찾을 수 없습니다.");
  }
  return { username: user.username, email: user.email };
}

export function mockRequestId(payload: { email: string }): { detail: string } {
  const store = loadStore();
  const users = store.users.filter((user) => user.email === payload.email);
  if (users.length === 0) {
    return { detail: "입력하신 이메일로 안내를 발송했습니다." };
  }
  return { detail: `아이디: ${users.map((user) => user.username).join(", ")}` };
}

export function mockRequestPasswordReset(payload: {
  username: string;
  email: string;
}): { detail: string } {
  const store = loadStore();
  const user = store.users.find(
    (item) => item.username === payload.username && item.email === payload.email
  );
  if (!user) {
    return { detail: "입력하신 이메일로 재설정 안내를 발송했습니다." };
  }
  const resetToken = generateToken();
  store.auth = { token: resetToken, username: user.username };
  saveStore(store);
  return { detail: `재설정 토큰: ${resetToken}` };
}

export function mockResetPassword(payload: {
  token: string;
  new_password: string;
}): { detail: string } {
  const store = loadStore();
  if (!store.auth || store.auth.token !== payload.token) {
    throw new Error("유효하지 않은 토큰입니다.");
  }
  const user = store.users.find((item) => item.username === store.auth?.username);
  if (!user) {
    throw new Error("사용자를 찾을 수 없습니다.");
  }
  user.password = payload.new_password;
  store.auth = null;
  saveStore(store);
  return { detail: "비밀번호가 변경되었습니다." };
}
