# Government Dashboard (Frontend)

This is a Vite + React + TypeScript frontend scaffold for the Control Panel (employees + admin).

Quick start:

1. Copy `.env.example` to `.env` and set `VITE_API_BASE_URL` to your backend (e.g. http://localhost:3000)

2. Install and run:

# Government Dashboard (Frontend)

Vite + React + TypeScript frontend scaffold for the Control Panel (employees + admin).

Prerequisites

- Node 18+ and a package manager (pnpm, npm, or yarn).
- Backend running and reachable; set its base URL in `.env`.

Quick start

1. Copy `.env.example` to `.env` and set the backend URL:

```bash
cp .env.example .env
# edit .env and set VITE_API_BASE_URL, e.g. VITE_API_BASE_URL=http://localhost:3000
```

2. Install dependencies and run the dev server (pick your package manager):

```bash
pnpm install
pnpm dev

# or
npm install
npm run dev

# or
yarn install
yarn dev
```

What this scaffold includes

- Routing and protected routes (`src/App.tsx`, `src/components/ProtectedRoute.tsx`).
- Authentication hooks (`src/hooks/useAuth.tsx`) using `localStorage.token` and optional `refreshToken`.
- Axios API client (`src/api/client.ts`) using `VITE_API_BASE_URL`.
- API wrappers for auth and complaints (`src/api/auth.ts`, `src/api/complaints.ts`).
- Pages: Login, Signup, Dashboard, Complaints list, Complaint detail, Reports (MUI-based).

Notes & next steps

- Endpoints are wired to the backend paths present in your Insomnia collection (e.g. `/authentication/signin`, `/authentication/signup`, `/complaints`, `/complaints/employee/*`). If your backend uses different routes, update `src/api/*` accordingly.
- For production build: `pnpm build` (or `npm run build`) then serve the `dist` folder.
- I can add refresh-token auto-refresh, file attachments, department/user pages, or export/reporting features next—tell me which you want prioritized.
