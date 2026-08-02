# Taskaat — Frontend

The client application for Taskaat, a lightweight team task board. Built with Next.js.

This is the **frontend** repository. The backend API lives in a separate repository: `<add backend repo link here>`

## Tech Stack
Next.js (App Router), Redux Toolkit, Material UI (MUI), Tailwind CSS

## Architecture Overview

```
taskaat-frontend/
├── app/
│   ├── page.jsx                        → Login / Register (toggle) + landing
│   ├── register/                        → (if used as a separate route)
│   └── (protected)/                      → Route group — every page inside requires auth
│       ├── layout.jsx                     → Wraps children in <ProtectedRoute>
│       └── projects/
│           ├── page.jsx                    → Projects list (owned / member)
│           ├── new/page.jsx                 → Create project form
│           └── [id]/page.jsx                 → Project details: task board, filters, members
├── components/                            → Reusable UI (TaskFormModal, MembersSection, ProtectedRoute, StoreProvider...)
└── lib/
    ├── store.js                            → Redux store factory
    └── features/                            → Redux slices (FormSlice, ProjectSlice, TaskSlice)
```

### Auth flow
- On login/register, the user + JWT are stored in Redux state **and** in `localStorage`.
- On app load, `StoreProvider` reads from `localStorage` and rehydrates the Redux store, so the session survives a page refresh.
- `ProtectedRoute` (wrapping every route under the `(protected)` route group) redirects to `/` if no authenticated user is found once loading finishes.
- Every API request attaches the JWT as `Authorization: Bearer <token>`.

### Authorization awareness in the UI
The UI mirrors the backend's authorization rules:
- Only a project's **owner** sees the "Delete project" button and the member-management controls.
- Any project **member** can create, edit, and delete tasks and change their status.

The actual security boundary lives in the backend — the UI hides controls the user shouldn't use, but the API independently re-validates every request.

## Getting Started

### Prerequisites
- Node.js 18+
- The backend API running (see the backend repository's README)

### Setup
```bash
git clone <frontend-repo-url>
cd taskaat-frontend
npm install
cp .env.local.example .env.local
```
Set `NEXT_PUBLIC_API_URL` in `.env.local` to point to your running backend, e.g. `http://localhost:3000/api`.

### Run
```bash
npm run dev
```
The app runs on `http://localhost:3001` by default (or another port if 3000 is already taken by the backend).

## Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_URL` | Base URL of the backend API, e.g. `http://localhost:3000/api` |

See `.env.local.example` for a ready-to-copy template.

## Test Accounts
See the backend repository's README for seeded Admin/Member credentials (`npm run seed` in the backend project).

## Live Demo
- App URL: _add Vercel URL here after deployment_

## Related
- Backend repository: `<add backend repo link here>`
