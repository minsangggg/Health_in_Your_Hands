# 시니어 무료견적 퍼널 클론 - 1단계 스펙

## 목표
- 모두닥 “시니어 무료견적(백내장/임플란트)” 흐름과 유사한 UI/UX를 구현합니다.
- Next.js(App Router) + Django/DRF + Postgres 기반으로 구성합니다.
- 실제 자산/상표/코드는 사용하지 않고, 구조/흐름만 유사하게 재구성합니다.

## 범위(1단계)
- 핵심 퍼널: 랜딩 → 질문 폼 → 결과 → 마이페이지
- 실 API 연동으로 E2E 동작(견적 생성 → 결과 조회 → 상담 요청 → 마이페이지)
- 시니어 친화 UI: 큰 글씨, 명확한 CTA, 단계 표시, 단순한 에러 문구
- 앱형 레이아웃: 상단 고정 헤더 + 콘텐츠 스크롤 + 하단 고정 탭바(폭 375px 기준)

## 화면/흐름
1) `/` (시니어 랜딩)
   - 앱형 레이아웃 유지(상단 고정 + 하단 탭)
   - 빠른 견적 메시지 + 백내장/임플란트 CTA
   - 신뢰/통계 영역 + 핵심 이점 카드

2) `/senior/quote` (질문 폼)
   - 단계형 폼 + 진행바(선형)
   - 필드: 치료 선택, 연령대, 활동 수준, 선호 지역
   - 제출 시 `/senior/result/[quoteId]` 이동

3) `/senior/result/[quoteId]` (결과)
   - 병원 카드 리스트 + 정렬 규칙 반영
   - 결과가 없으면 EmptyState + CTA
   - “카카오 전송처럼 보이는 링크 공유” UI 제공(링크 복사/문자/이메일)

4) `/senior/mypage` (마이페이지)
   - 받은 견적/상담 요청 내역 표시
   - 견적 결과 링크 재진입 가능

## 공통 컴포넌트
- Header/Nav, BottomNav
- Hero, FeedBanner, ActionBanner
- TrustStats, FeatureSection, StepsPreview
- QuoteForm, ProgressBar
- ResultList, HospitalCard, PriceBox
- CTAButton, EmptyState, Skeleton
- SharePanel(링크 기반 공유 UI)

## 라우팅(Next.js App Router)
- `app/page.tsx` → 시니어 랜딩
- `app/senior/page.tsx`
- `app/senior/quote/page.tsx`
- `app/senior/result/[quoteId]/page.tsx`
- `app/senior/mypage/page.tsx`

## API 계약서(DRF)
Base: `/api`

### POST `/api/quotes/`
Request:
```json
{
  "user_key": "string",
  "treatment_id": 1,
  "age_group": "70-79",
  "activity_level": "medium",
  "preferred_region": "강남"
}
```
Response:
```json
{
  "id": 123,
  "user_key": "string",
  "treatment": { "id": 1, "name": "백내장" },
  "age_group": "70-79",
  "activity_level": "medium",
  "preferred_region": "강남",
  "created_at": "2026-01-12T11:20:08Z"
}
```

### GET `/api/quotes/{id}/`
Response: QuoteRequest 상세(형식 동일)

### GET `/api/quotes/{id}/results/`
Response:
```json
{
  "quote_id": 123,
  "results": [
    {
      "hospital_id": 10,
      "hospital_name": "예시안과",
      "region": "강남",
      "rating": 4.7,
      "review_count": 320,
      "quote_count": 1800,
      "price_min": 1200000,
      "price_max": 1800000,
      "notes": "1:1 상담 가능"
    }
  ]
}
```

### POST `/api/consults/`
Request:
```json
{
  "user_key": "string",
  "quote_request_id": 123,
  "phone": "01012345678",
  "callback_time": "오후 3시 이후"
}
```
Response:
```json
{
  "id": 55,
  "status": "new",
  "created_at": "2026-01-12T11:22:30Z"
}
```

### GET `/api/mypage/{user_key}/`
Response:
```json
{
  "user_key": "string",
  "quotes": [
    { "id": 123, "treatment": "백내장", "created_at": "2026-01-12T11:20:08Z" }
  ],
  "consults": [
    { "id": 55, "quote_request_id": 123, "status": "new", "created_at": "2026-01-12T11:22:30Z" }
  ]
}
```

## 데이터 모델(MVP)
- Treatment(id, name, is_senior_default)
- Hospital(id, name, region, rating, review_count, quote_count)
- HospitalTreatment(id, hospital_id, treatment_id, price_min, price_max, notes)
- QuoteRequest(id, user_key, treatment_id, age_group, activity_level, preferred_region, created_at)
- QuoteResult(id, quote_request_id, hospital_id, est_price_min, est_price_max, created_at)
- ConsultRequest(id, user_key, quote_request_id, phone, callback_time, status, created_at)

## 매칭 로직(MVP)
- QuoteRequest 생성 시 HospitalTreatment 매칭
- 선호 지역 병원을 우선 포함하고 부족하면 타 지역으로 보완
- 5~10개 병원 결과 생성
- 정렬: quote_count desc → rating desc → review_count desc

## 참고
- UI/문구는 모두 오리지널로 작성합니다.
- 카카오 전송은 “링크 공유 UI”로만 흉내 내고, 실제 연동은 추후 확장합니다.

## 테스트 시나리오(간단)
### 준비
- 백엔드: `docker compose up -d` → `python manage.py migrate` → `python manage.py seed_demo` → `python manage.py runserver`
- 프론트: `npm install` → `npm run dev`

### 시나리오 1: 견적 생성 → 결과 확인
1) `http://localhost:3000` 접속  
2) “백내장 견적 시작” 클릭 → `/senior/quote` 이동  
3) 단계별 질문 입력(치료/연령/활동/지역)  
4) 제출 후 `/senior/result/{quoteId}` 이동  
5) 결과 카드 5~10개 표시 확인

기대 결과
- 단계 진행 표시가 보이고, 누락 시 짧은 에러 문구가 표시됨
- 결과 카드에 병원명/평점/리뷰/가격 범위가 노출됨

### 시나리오 2: 상담 요청 → 마이페이지 확인
1) 결과 카드의 “상담 요청” 실행  
2) 전화번호 미입력 시 에러 문구 확인  
3) 전화번호 입력 후 요청 성공 메시지 확인  
4) 하단 탭에서 마이페이지 이동 → 견적/상담 내역 확인

기대 결과
- 상담 요청 성공 메시지가 표시됨
- 마이페이지에 방금 만든 견적/상담 내역이 노출됨

### 시나리오 3: EmptyState 확인(선택)
- 결과 데이터가 없을 경우 EmptyState가 노출되고 CTA가 보임
