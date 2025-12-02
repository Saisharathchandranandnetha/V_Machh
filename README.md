# VVmach Daily Tech News & Markets

A mobile-first web app combining daily tech news and real-time market updates. Frontend is Next.js + Tailwind; backend is Express with caching and API key handling.

## Prerequisites
- Node.js 18+ (LTS recommended)
- NewsAPI key (`https://newsapi.org`)

## Setup

### Backend
```
cd backend
cp .env.example .env
# edit .env to set NEWSAPI_KEY
npm install
npm run dev
```
Backend will start on http://localhost:4000

### Frontend
```
cd frontend
cp .env.local.example .env.local
npm install
npm run dev
```
Frontend will start on http://localhost:3000

## Environment
- Frontend reads `NEXT_PUBLIC_API_BASE_URL` to call the backend (default http://localhost:4000).

## Deploy
- Backend: Render (recommended). Add env vars from `backend/.env.example`.
- Frontend: Vercel or Netlify. Set `NEXT_PUBLIC_API_BASE_URL` to your backend URL.

## Features
- Tech news via NewsAPI (top headlines, category, search, pagination)
- Markets via Yahoo Finance (major tech stocks + crypto)
- Bookmarks in local storage
- Optional audio summaries using browser SpeechSynthesis 