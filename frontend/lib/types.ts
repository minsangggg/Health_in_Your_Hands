export type QuoteResult = {
  hospital_id: number;
  hospital_name: string;
  region: string;
  rating: number;
  review_count: number;
  quote_count: number;
  price_min: number;
  price_max: number;
  notes: string;
};

export type QuoteResponse = {
  id: number;
  user_key: string;
  treatment: { id: number; name: string };
  age_group: string;
  activity_level: string;
  preferred_region: string;
  created_at: string;
};

export type QuoteResultsResponse = {
  quote_id: number;
  results: QuoteResult[];
};

export type QuoteSummary = {
  id: number;
  treatment: string;
  created_at: string;
};

export type ConsultSummary = {
  id: number;
  quote_request_id: number;
  status: string;
  created_at: string;
};

export type MyPageData = {
  user_key: string;
  quotes: QuoteSummary[];
  consults: ConsultSummary[];
};

export type QnaAnswer = {
  id: number;
  doctor_name: string;
  body: string;
  created_at: string;
};

export type QnaQuestion = {
  id: number;
  category: string;
  title: string;
  body: string;
  created_at: string;
  answer_count: number;
  answers: QnaAnswer[];
};

export type Review = {
  id: number;
  category: string;
  hospital_name: string;
  title: string;
  body: string;
  rating: number;
  receipt_image_url: string;
  created_at: string;
};

export type AuthUser = {
  username: string;
  email: string;
};

export type AuthResponse = {
  token: string;
  user: AuthUser;
};
