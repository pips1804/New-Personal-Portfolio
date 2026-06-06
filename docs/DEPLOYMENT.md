# Deployment Guide

End-to-end deployment of the portfolio: Supabase (DB + auth + storage) →
Render (Express API) → Vercel (React frontend).

---

## 1. Supabase

1. Create a new Supabase project at <https://supabase.com>.
2. In the SQL Editor, paste and run [`supabase-setup.sql`](./supabase-setup.sql).
   This creates all tables, RLS policies, and seeds an empty `site_settings` row.
3. In **Storage**, create four **public** buckets:
   - `project-images`
   - `gallery`
   - `tech-icons`
   - `assets`
4. In **Authentication → Users**, create a single user with email + password.
5. Mark that user as admin by running this in the SQL editor:

   ```sql
   update auth.users
   set raw_app_meta_data =
     jsonb_set(coalesce(raw_app_meta_data, '{}'::jsonb), '{role}', '"admin"')
   where email = 'you@example.com';
   ```

6. From **Project Settings → API**, grab:
   - `Project URL` → `SUPABASE_URL` and `VITE_SUPABASE_URL`
   - `anon` public key → `VITE_SUPABASE_ANON_KEY`
   - `service_role` secret → `SUPABASE_SERVICE_ROLE_KEY` (**backend only — never expose**)

---

## 2. Backend → Render **or** Vercel

### Option A — Render (always-on server)

1. Push the repo to GitHub.
2. In Render, choose **New → Web Service** and connect the repo.
   Use the root [`render.yaml`](../render.yaml) blueprint, or configure manually:
   - **Root Directory:** `backend` (not `src`)
   - **Build Command:** `npm install --include=dev && npm run build`
   - **Start Command:** `npm start`
3. Configure environment variables (Render prompts you for the `sync: false` ones):
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `FRONTEND_URL` — your exact Vercel URL(s), comma-separated if needed:
     `https://your-name.vercel.app,https://your-name-git-main-user.vercel.app`
     (must match the browser address bar **exactly**, including `https` and no trailing `/`)
   - `EMAIL_FROM` and `RESEND_API_KEY` (optional — if omitted, contact form logs to console)
4. Deploy. Verify at `https://<your-render-host>/health`.

### Option B — Vercel (serverless API, second project)

See **[VERCEL-BACKEND.md](./VERCEL-BACKEND.md)** for the full step-by-step guide.

Summary: create a **second** Vercel project with **Root Directory = `backend`**, set
Supabase + `FRONTEND_URL` env vars, deploy, then point frontend
`VITE_API_BASE_URL` to `https://<api-project>.vercel.app/api`.

---

## 3. Frontend → Vercel

1. In Vercel, **Add New → Project** and import the repo.
2. **Root Directory:** `frontend`
3. Vercel autodetects Vite; the included [`vercel.json`](../frontend/vercel.json)
   already configures rewrites + security headers.
4. Set environment variables in **Settings → Environment Variables**:
   - `VITE_API_BASE_URL` → `https://<your-api-host>/api` (Render **or** Vercel backend URL)
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Deploy.

---

## 4. Custom Domain (optional)

In Vercel, add a custom domain and follow the DNS instructions. Once verified,
add the same custom domain to Render's backend as `FRONTEND_URL` so CORS lets
the new origin through.

---

## 5. Troubleshooting: Vercel shows old / partial content

The public site loads data from **Render** (`VITE_API_BASE_URL`), not directly from Supabase.
If the API call fails, hooks fall back to **mock data** in `frontend/src/utils/mockData.ts`.

1. **Browser DevTools → Network** on your Vercel site. Requests to
   `https://<render-host>/api/projects` (and `/tech`, `/gallery`, etc.) should be **200**.
   - **CORS error** → set `FRONTEND_URL` on Render to your exact Vercel URL and redeploy backend.
   - **Failed / localhost** → `VITE_API_BASE_URL` was not set on Vercel; add it and **redeploy** frontend.
2. **Test API directly** in the browser:
   - `https://<render-host>/health` → should return `"status":"ok"` and `"supabase":true`
   - `https://<render-host>/api/projects` → should return your JSON rows
3. **Vercel env vars** (then trigger a new deployment — Vite bakes them at build time):
   - `VITE_API_BASE_URL` = `https://<render-host>/api` (must end with `/api`)
   - `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (for admin login only)
4. **Homepage vs full pages**: Home shows only **featured** projects (max 6), **12** tech items,
   and **4** gallery photos. Use `/projects`, `/tech-stack`, `/gallery` for everything.
5. **Empty tables**: If the API returns `[]` for a section, the app may show mock data for that
   section (`fallbackOnEmpty`). Seed with `docs/supabase-seed-jhon-content.sql` or add content in admin.

---

## 6. Production Checklist

- [ ] Supabase RLS verified — public `anon` key cannot mutate tables
- [ ] Admin user created and tagged with `role: admin` in `app_metadata`
- [ ] CORS on backend locked to your Vercel domain
- [ ] `NODE_ENV=production` on backend
- [ ] Resend API key configured (or contact form runs in dry-run mode)
- [ ] Sitemap.xml URLs updated to your real domain
- [ ] `index.html` OG image points to a real CDN-hosted image
- [ ] Lighthouse run with no scores below 90 on the homepage

---

## 7. CI

The included [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) runs
on every PR:

- Frontend: `npm ci` → `npm run lint` → `npm run build`
- Backend: `npm ci` → `npm run typecheck` → `npm run build`

Vercel and Render both auto-deploy on pushes to `main` once the GitHub integration is connected.
