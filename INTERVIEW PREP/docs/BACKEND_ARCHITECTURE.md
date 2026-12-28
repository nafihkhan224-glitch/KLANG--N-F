# KLANG 2.0 – Backend & Security Architecture Blueprint

KLANG 2.0 runs completely offline and statically on **GitHub Pages** today via `localStorage` and static data modules. When deploying live student accounts, real-time daily news, and tamper-proof XP rankings, attach a secure backend (e.g., Supabase, Firebase, or a Node/Cloudflare Worker REST API) implementing the contract in `js/api-adapter.js`.

## Core Principles

- **Never place API keys, news API secrets, or admin credentials in frontend code.**
- **All XP awards must be verified and written server-side** using idempotent `claim_id` keys (`UNIQUE(user_id, claim_id)`).
- **Admin actions require authenticated server-side role checks (`role = 'admin'`).** The in-browser Admin Dashboard runs in local preview/CMS mode only.
- **News feeds must come from licensed APIs or public RSS feeds fetched server-side**, storing only compliant headlines, summaries, attribution, and outbound links with genuine publication timestamps.

## Suggested Database Schema (PostgreSQL / Supabase)

```sql
create table profiles (
  id uuid primary key references auth.users(id),
  display_name text not null,
  avatar_color text default 'cyan',
  cefr_level text check (cefr_level in ('A1','A2','B1','B2','C1','C2')) default 'B1',
  daily_goal_min int default 20,
  role text check (role in ('student','admin')) default 'student',
  subscription_tier text check (subscription_tier in ('free','plus','pro')) default 'free',
  xp_total int not null default 0,
  streak_days int not null default 0,
  last_active_date date,
  created_at timestamptz default now()
);

create table xp_events (
  id bigserial primary key,
  user_id uuid not null references profiles(id) on delete cascade,
  claim_id text not null,
  amount int not null check (amount > 0 and amount <= 200),
  category text not null,
  reason text,
  created_at timestamptz default now(),
  unique (user_id, claim_id)
);

create table articles (
  id text primary key,
  headline text not null,
  category text not null,
  cefr_level text check (cefr_level in ('A1','A2','B1','B2','C1','C2')) not null,
  summary_en text not null,
  body_paragraphs jsonb not null,
  source_name text not null,
  source_url text,
  source_type text check (source_type in ('live','editorial','admin')) not null,
  published_at timestamptz,
  audio_url text,
  is_premium boolean default false,
  status text check (status in ('draft','published')) default 'draft',
  questions jsonb default '[]'::jsonb,
  updated_by uuid references profiles(id),
  updated_at timestamptz default now()
);

create table notebook_words (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  word text not null,
  meaning_en text not null,
  cefr_level text,
  topic text default 'Allgemein',
  pos text,
  srs_interval_days int default 0,
  srs_ease real default 2.5,
  srs_reps int default 0,
  next_review_date date default current_date,
  learned boolean default false,
  unique (user_id, word)
);
```

## Suggested API Endpoints

- `GET /api/news?level=B1&category=all` — Returns published articles (cached server-side from licensed API / RSS feeds + admin-published articles).
- `POST /api/admin/articles` — Admin-only create/update/publish.
- `GET /api/lexikon?q=gesundheit` — Structured dictionary lookup backed by curated data / Wiktionary / DWDS.
- `POST /api/xp/claim` — Validates completion and awards XP idempotently using `claim_id`.
- `GET /api/leaderboard?period=weekly` — Public anonymized rank comparison board.
- `GET / POST /api/notebook` — Syncs personal SM-2 spaced repetition notebook.

## Environment Variables (Server-Side Only)

- `NEWS_API_KEY` (if using a licensed news provider)
- `DATABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY`
- `ADMIN_ALLOWLIST_IDS`
- `TTS_PROVIDER_KEY` (if adding cloud neural German TTS MP3 generation)
