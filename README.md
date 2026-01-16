# 메디픽(개인 프로젝트)

## 1) 개요
메디픽은 의료 견적/상담/추천을 위한 데모 서비스입니다. 디벨롭 진행중입니다.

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

## 4) 라우팅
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

## 5) 공통 컴포넌트
- `HeaderNav`, `BottomNav`
- `FeedBanner`, `AdBanner`, `ActionBanner`
- `QuickQuoteCard`, `SpecialDeals`, `CategoryGrid`
- `StatRow`, `HomeInfoSection`
- `ResultList`, `HospitalCard`, `PriceBox`
- `CTAButton`, `EmptyState`, `Skeleton`
- `SharePanel`

## 6) MVP 데이터 모델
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

## 7) 짧은 소개 영상
![medipik](https://github.com/user-attachments/assets/66386a9d-c843-420a-94d7-cc8699b05fbe)

