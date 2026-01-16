# 메디픽 - 손안의 건강

## 1) 개요
메디픽은 시니어 대상 의료 견적/상담 흐름을 위한 데모 서비스입니다. 프론트엔드는 웹이지만 모바일 앱처럼 보이도록 프레임 스타일을 적용했고, 백엔드는 Django/DRF API로 구성되어 있습니다.

## 2) 기술 스택
- 프론트엔드: Next.js (App Router), React, TypeScript
- 백엔드: Django 5 + Django REST Framework
- 데이터베이스: Postgres (docker-compose)
- CI: GitHub Actions

## 3) 프로젝트 구조
- `frontend/` - Next.js 앱
- `backend/` - Django 프로젝트 및 앱
- `.github/workflows/` - CI 워크플로우
- `docker-compose.yml` - 로컬 DB

## 4) 로컬 실행 (CMD)
백엔드:
```bat
cd /d C:\Users\user\.vscode\Health_in_Your_Hands
docker compose up -d
cd backend
python -m venv .venv
.\.venv\Scripts\activate.bat
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

프론트엔드:
```bat
cd /d C:\Users\user\.vscode\Health_in_Your_Hands\frontend
npm install
npm run dev
```

## 5) 환경 변수
백엔드는 `backend/.env`를 읽습니다(커밋 금지). 예시:
```
DEBUG=1
SECRET_KEY=changeme-in-dev
ALLOWED_HOSTS=localhost,127.0.0.1
DB_NAME=health_senior
DB_USER=health_user
DB_PASSWORD=health_pass
DB_HOST=localhost
DB_PORT=5432
CORS_ALLOWED_ORIGINS=http://localhost:3000
```

## 6) 라우팅
주요 페이지(프론트엔드):
- `/` 및 `/senior` (랜딩)
- `/login`, `/signup`
- `/search`
- `/account/forgot-id`, `/account/forgot-password`, `/account/reset-password`
- `/senior/quote`
- `/senior/result/[quoteId]`
- `/senior/mypage`
- `/senior/deals`
- `/senior/consult`
- `/senior/review`
- `/senior/specials`
- `/senior/hospitals/[slug]`

## 7) 공통 컴포넌트
- `HeaderNav`, `BottomNav`
- `FeedBanner`, `AdBanner`, `ActionBanner`
- `QuickQuoteCard`, `SpecialDeals`, `CategoryGrid`
- `StatRow`, `HomeInfoSection`
- `ResultList`, `HospitalCard`, `PriceBox`
- `CTAButton`, `EmptyState`, `Skeleton`
- `SharePanel`

## 8) API 요약
베이스: `/api`
- `POST /api/quotes/`
- `GET /api/quotes/{id}/`
- `GET /api/quotes/{id}/results/`
- `POST /api/consults/`
- `GET /api/mypage/{user_key}/`
- `POST /api/auth/register/`, `POST /api/auth/login/`
- `GET /api/auth/me/`

## 9) MVP 데이터 모델
- Treatment
- Hospital
- HospitalTreatment
- QuoteRequest
- QuoteResult
- ConsultRequest
- Question
- Answer
- Review
- PasswordResetToken

## 10) 이미지 / 광고
회전 광고 이미지는 `frontend/public/ads/`에 있고, 다음 컴포넌트에서 `/ads/...`로 참조합니다:
- `frontend/components/AdBanner.tsx`

이미지를 교체할 때는 파일명을 그대로 유지하거나 경로를 업데이트하세요.

## 11) GitHub Actions
- 백엔드 CI: `.github/workflows/backend-ci.yml` (Django 체크 + 마이그레이션, Postgres 서비스)
- 프론트엔드 CI: `.github/workflows/frontend-ci.yml` (npm ci + npm run build)
