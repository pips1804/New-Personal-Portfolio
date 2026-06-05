-- ============================================================
-- Personal Portfolio · Supabase Schema
-- Run this in the Supabase SQL editor on a fresh project.
-- ============================================================

-- Enable required extensions
create extension if not exists "pgcrypto";

-- ------------------------------------------------------------
-- Tables
-- ------------------------------------------------------------

create table if not exists public.projects (
  id           uuid primary key default gen_random_uuid(),
  title        text not null,
  slug         text unique not null,
  description  text,
  long_desc    text,
  cover_image  text,
  images       text[] not null default '{}',
  live_url     text,
  github_url   text,
  tech_tags    text[] not null default '{}',
  is_featured  boolean not null default false,
  order_index  integer not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create table if not exists public.technologies (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  category     text not null check (category in ('frontend','backend','database','devops','tools')),
  icon_url     text,
  proficiency  integer not null default 3 check (proficiency between 1 and 5),
  order_index  integer not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create table if not exists public.experiences (
  id             uuid primary key default gen_random_uuid(),
  company        text not null,
  role           text not null,
  start_date     date not null,
  end_date       date,
  is_current     boolean not null default false,
  description    text,
  achievements   text[] not null default '{}',
  tech_used      text[] not null default '{}',
  company_url    text,
  order_index    integer not null default 0,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create table if not exists public.gallery_images (
  id            uuid primary key default gen_random_uuid(),
  title         text,
  alt_text      text,
  image_url     text not null,
  storage_path  text not null,
  order_index   integer not null default 0,
  created_at    timestamptz not null default now()
);

create table if not exists public.site_settings (
  id              uuid primary key default gen_random_uuid(),
  full_name       text,
  title           text,
  bio_short       text,
  bio_long        text,
  profile_image   text,
  resume_url      text,
  email           text,
  github_url      text,
  linkedin_url    text,
  instagram_url   text,
  twitter_url     text,
  updated_at      timestamptz not null default now()
);

-- ------------------------------------------------------------
-- Row Level Security
-- All tables: public can READ; only authenticated 'admin' role can WRITE.
-- Note: the backend uses the service role key which bypasses RLS, so these
-- policies primarily protect direct access from the frontend's anon key.
-- ------------------------------------------------------------

alter table public.projects        enable row level security;
alter table public.technologies    enable row level security;
alter table public.experiences     enable row level security;
alter table public.gallery_images  enable row level security;
alter table public.site_settings   enable row level security;

-- Helper: does the JWT carry an admin role?
create or replace function public.is_admin() returns boolean
language sql stable as $$
  select coalesce(auth.jwt() ->> 'role', auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
$$;

-- projects
drop policy if exists "projects_select_public" on public.projects;
create policy "projects_select_public" on public.projects
  for select using (true);
drop policy if exists "projects_admin_all" on public.projects;
create policy "projects_admin_all" on public.projects
  for all using (public.is_admin()) with check (public.is_admin());

-- technologies
drop policy if exists "tech_select_public" on public.technologies;
create policy "tech_select_public" on public.technologies for select using (true);
drop policy if exists "tech_admin_all" on public.technologies;
create policy "tech_admin_all" on public.technologies
  for all using (public.is_admin()) with check (public.is_admin());

-- experiences
drop policy if exists "experience_select_public" on public.experiences;
create policy "experience_select_public" on public.experiences for select using (true);
drop policy if exists "experience_admin_all" on public.experiences;
create policy "experience_admin_all" on public.experiences
  for all using (public.is_admin()) with check (public.is_admin());

-- gallery_images
drop policy if exists "gallery_select_public" on public.gallery_images;
create policy "gallery_select_public" on public.gallery_images for select using (true);
drop policy if exists "gallery_admin_all" on public.gallery_images;
create policy "gallery_admin_all" on public.gallery_images
  for all using (public.is_admin()) with check (public.is_admin());

-- site_settings
drop policy if exists "settings_select_public" on public.site_settings;
create policy "settings_select_public" on public.site_settings for select using (true);
drop policy if exists "settings_admin_all" on public.site_settings;
create policy "settings_admin_all" on public.site_settings
  for all using (public.is_admin()) with check (public.is_admin());

-- ------------------------------------------------------------
-- Storage Buckets
-- Run these from the Supabase Dashboard → Storage, or via the JS client:
-- ------------------------------------------------------------

-- Public buckets to create:
--   - project-images
--   - gallery
--   - tech-icons
--   - assets
-- All should be set to "Public" so URLs returned by getPublicUrl() are reachable.

-- Optional: seed a single site_settings row.
insert into public.site_settings (full_name, title, bio_short, bio_long)
values ('Your Name', 'Your title', 'Short bio for hero.', 'Longer bio for about.')
on conflict do nothing;

-- ------------------------------------------------------------
-- Setting an admin role
-- After creating a user in Supabase Auth, run this to mark them admin:
--   update auth.users
--   set raw_app_meta_data = jsonb_set(coalesce(raw_app_meta_data, '{}'::jsonb), '{role}', '"admin"')
--   where email = 'you@example.com';
-- ------------------------------------------------------------
