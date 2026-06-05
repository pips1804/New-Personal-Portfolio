# Personal Portfolio

> Liquid-glass personal portfolio with a Supabase-powered admin dashboard.
> Stack: **PERN + Supabase** · React + Vite + TS · Express + TS · Tailwind v4 · Framer Motion

Full architecture & phased plan: [`docs/PORTFOLIO_PLAN.md`](docs/PORTFOLIO_PLAN.md)
Deployment guide: [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md)
Supabase SQL: [`docs/supabase-setup.sql`](docs/supabase-setup.sql)

---

## Status — all 10 phases complete

| # | Phase | Status |
| --- | --- | --- |
| 1 | Project setup | ✅ |
| 2 | UI foundation (design tokens, layout, theme, router) | ✅ |
| 3 | Landing page (Hero, About, Tech, Experience, Projects, Gallery, Contact) | ✅ |
| 4 | Supabase auth (login + ProtectedRoute + backend JWT middleware) | ✅ |
| 5 | Admin dashboard (sidebar, tables, forms, uploader) | ✅ |
| 6 | Backend API (controllers, routes, Zod validators, storage service) | ✅ |
| 7 | Dynamic content (axios services + custom hooks + mock fallback) | ✅ |
| 8 | Animations & polish (Framer Motion, reduced-motion respect, error boundary) | ✅ |
| 9 | SEO / a11y / perf (Helmet, lazy routes, code-split, robots, sitemap) | ✅ |
| 10 | Deployment (Vercel + Render configs, GitHub Actions, SQL schema) | ✅ |

The site works offline-first with mock data when Supabase/API env vars are
absent, so you can spin it up locally with **zero configuration** and only
flip on production data once you've configured Supabase.

---

## Project Layout

```
portfolio/
├── frontend/         # React + Vite app — port 5173
│   ├── src/
│   │   ├── components/{ui,layout,sections,admin}
│   │   ├── pages/{Home,Projects,TechStack,NotFound,admin/*}
│   │   ├── hooks/    # useTheme, useAuth, useProjects, useRemoteData, …
│   │   ├── store/    # zustand: theme, auth, content
│   │   ├── services/ # axios + per-resource client
│   │   ├── router/   # AppRouter, ProtectedRoute
│   │   ├── utils/    # supabaseClient, mockData, cn, formatDate
│   │   └── styles/   # globals.css, glassmorphism.css
│   ├── public/       # robots.txt, sitemap.xml, favicon.svg
│   └── vercel.json
│
├── backend/          # Express + TS API — port 5000
│   ├── src/
│   │   ├── config/   # env (zod-validated), supabase admin client
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/ # auth, validate, upload, error
│   │   ├── services/   # storage, email
│   │   └── validators/ # zod schemas
│   ├── server.ts
│   └── render.yaml
│
├── shared/types/     # cross-package interfaces (Project, Technology, …)
├── docs/             # plan, deployment, SQL
└── .github/workflows/ci.yml
```

---

## Setup

```bash
git clone <repo>
cd personal-portfolio

# Install both packages in parallel
cd frontend && npm install && cd ..
cd backend  && npm install && cd ..

# Configure env (both files are optional in dev — site falls back to mock data)
cp .env.example frontend/.env.local
cp .env.example backend/.env
```

---

## Development

```bash
# Terminal 1
cd frontend && npm run dev      # → http://localhost:5173

# Terminal 2
cd backend  && npm run dev      # → http://localhost:5000
```

Useful URLs:

- Site: <http://localhost:5173>
- Admin: <http://localhost:5173/admin/login>
- API health: <http://localhost:5000/health>

---

## Scripts

### Frontend

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build |
| `npm run lint` | ESLint |

### Backend

| Command | Purpose |
| --- | --- |
| `npm run dev` | nodemon + tsx hot reload |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run compiled output |
| `npm run typecheck` | Type-check without emitting |

---

## Going to production

See [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) for the full Supabase → Render → Vercel walkthrough.

Short version:

1. Run [`docs/supabase-setup.sql`](docs/supabase-setup.sql) in your Supabase project.
2. Create 4 public storage buckets: `project-images`, `gallery`, `tech-icons`, `assets`.
3. Create an admin user and set `app_metadata.role = 'admin'`.
4. Deploy the backend to Render (uses `backend/render.yaml`).
5. Deploy the frontend to Vercel with `Root Directory = frontend`.
6. Fill in env vars in both platforms.

---

## License

ISC
