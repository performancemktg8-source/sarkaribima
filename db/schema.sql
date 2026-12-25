-- ============================================================
-- SarkariBima — Neon (Postgres) setup
-- Run this in: Neon dashboard → your project → SQL Editor → Run
-- ============================================================

-- Callback form submissions
create table if not exists leads (
  id bigserial primary key,
  name text not null,
  phone text not null,
  city text,
  product text,
  created_at timestamptz default now()
);

-- Site content (logo, page banners, blog posts) — single row id = 1
create table if not exists site_content (
  id int primary key,
  data jsonb not null default '{}'::jsonb
);

insert into site_content (id, data)
  values (1, '{}'::jsonb)
  on conflict (id) do nothing;

-- Done. Access is server-only (via DATABASE_URL), so no row-level
-- security is needed — the anon browser never touches the database directly.
