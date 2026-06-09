# Nexus Lead Frontend

React + Vite frontend for the Nexus Lead application.

This app provides the UI for:

- lead search and scraping workflows
- website scan insights
- contacts and history views
- AI outreach generation
- Supabase authentication flow

## Stack

- React 19
- Vite
- React Router
- Axios
- Zustand
- TanStack Query
- Supabase JS

## Prerequisites

- Node.js 18+
- npm
- A running backend API (local or deployed)
- Supabase project

## 1) Installation

```bash
npm install
```

## 2) Environment Variables

Create a `.env` file in the `frontend` folder:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_APP_URL=http://localhost:3001
```

Notes:

- `VITE_APP_URL` should point to backend domain (without `/api`), for example: `https://<your-backend-domain>`.
- Optional: set `VITE_API_URL` only if you want to override full API path directly.

## 3) Run Locally

```bash
npm run dev
```

Vite dev server usually runs at:

```text
http://localhost:5173
```

## Build & Preview

Build production assets:

```bash
npm run build
```

Preview local production build:

```bash
npm run preview
```

## Lint

```bash
npm run lint
```

## Deployment

Recommended: deploy frontend to Vercel/Netlify and backend separately.

### Vercel (recommended)

Set project root to `frontend` and add these environment variables in Vercel:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_APP_URL=https://<your-backend-domain>
```

Then deploy.

### Netlify

Build command:

```text
npm run build
```

Publish directory:

```text
dist
```

Set the same `VITE_*` environment variables in Netlify site settings.

## Backend Connection

Frontend API client reads:

```text
VITE_APP_URL (preferred)
VITE_API_URL (optional override)
```

If missing, it falls back to local backend:

```text
http://localhost:3001/api
```

## Security Notes

- Never commit `.env` files.
- Keep only publishable values in frontend env (Supabase anon key is public-safe by design).
- Do not put private service keys in frontend.

## Quick Start (Full App)

1. Start backend (`http://localhost:3001`).
2. Set frontend `.env` with local backend URL.
3. Start frontend (`http://localhost:5173`).
4. Log in and use the app.
