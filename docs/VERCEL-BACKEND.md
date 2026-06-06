# Deploy Backend to Vercel (Serverless)

This guide deploys the Express API as a **second Vercel project**, alongside your
existing **frontend** project. Supabase stays the same.

**Architecture**

```
Browser → Vercel (frontend)
       → Vercel (backend serverless)
       → Supabase
```

---

## Prerequisites

- Frontend already on Vercel
- Supabase project set up (`docs/supabase-setup.sql` + storage buckets)
- GitHub repo pushed

---

## Step 1 — Create the backend Vercel project

1. Go to [vercel.com](https://vercel.com) → **Add New → Project**
2. Import the **same GitHub repo** as the frontend
3. **Project name:** e.g. `portfolio-api` (this becomes your API URL)
4. **Root Directory:** click **Edit** → set to **`backend`**
5. Vercel should detect `backend/vercel.json` automatically
6. **Do not deploy yet** — set env vars first (Step 2)

---

## Step 2 — Backend environment variables

In **Settings → Environment Variables** (Production + Preview):

| Variable | Value |
|----------|--------|
| `NODE_ENV` | `production` |
| `SUPABASE_URL` | Your Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key (**never expose to frontend**) |
| `JWT_SECRET` | Long random string |
| `FRONTEND_URL` | Your **frontend** Vercel URL(s), comma-separated if needed: |
| | `https://your-site.vercel.app,https://your-site-git-main-you.vercel.app` |
| `EMAIL_FROM` | (optional) Contact form sender |
| `RESEND_API_KEY` | (optional) Contact form delivery |

**`FRONTEND_URL` rules**

- Include `https://`
- No trailing slash
- Must match the browser address bar exactly (CORS)

---

## Step 3 — Deploy the backend

1. Click **Deploy**
2. Wait for the build (`npm install --include=dev && npm run build`)
3. Note your API URL, e.g. `https://portfolio-api.vercel.app`

---

## Step 4 — Verify the API

Open in the browser:

1. `https://YOUR-API-URL.vercel.app/health`  
   → `"status": "ok"`, `"supabase": true`

2. `https://YOUR-API-URL.vercel.app/api/projects`  
   → JSON list of projects

If `/health` fails, check env vars and redeploy.

---

## Step 5 — Point the frontend at Vercel API

1. Open your **frontend** Vercel project (not the API project)
2. **Settings → Environment Variables**
3. Update:

   ```text
   VITE_API_BASE_URL=https://YOUR-API-URL.vercel.app/api
   ```

   Must end with `/api`.

4. **Deployments → Redeploy** the frontend (required — Vite bakes env at build time)

---

## Step 6 — Smoke test

1. Open your live frontend URL
2. Confirm projects, tech stack, gallery, and settings load
3. Test **Admin → Login** and a small edit + image upload

---

## Step 7 — Turn off Render (optional)

Once Vercel API works, you can delete or suspend the Render web service to avoid
running two backends.

---

## Local development (unchanged)

```bash
cd backend
npm run dev
```

`server.ts` still runs a normal Express server on port 5000.  
`api/index.ts` is **only** used on Vercel.

---

## Limits vs Render

| | Render (web service) | Vercel (serverless) |
|--|---------------------|---------------------|
| Always-on | Yes | No — cold starts |
| Request timeout | Generous | **10s** on Hobby |
| File uploads | Straightforward | Works; watch size/time |
| Cold start | ~30s when slept (free) | Often faster, still possible |

**Hobby plan:** function max duration is 10 seconds. Large gallery uploads may
need Pro (up to 60s) or keep Render for the API.

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| CORS error on frontend | Set `FRONTEND_URL` on **API** project to exact frontend URL; redeploy API |
| Frontend shows empty data | Set `VITE_API_BASE_URL` with `/api` suffix; **redeploy frontend** |
| Build: missing `@types/*` | Ensure `installCommand` uses `--include=dev` (in `vercel.json`) |
| 404 on all routes | Root Directory must be **`backend`**, not repo root |
| Upload timeout | File too large or >10s; upgrade Vercel plan or use Render for API |

---

## Quick checklist

- [ ] New Vercel project, Root Directory = `backend`
- [ ] Env: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `FRONTEND_URL`, `JWT_SECRET`
- [ ] `/health` and `/api/projects` return JSON
- [ ] Frontend `VITE_API_BASE_URL` = `https://…vercel.app/api`
- [ ] Frontend redeployed after env change
