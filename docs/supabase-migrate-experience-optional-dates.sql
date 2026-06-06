-- Run once in Supabase SQL Editor if experiences.start_date is still NOT NULL.
alter table public.experiences
  alter column start_date drop not null;
