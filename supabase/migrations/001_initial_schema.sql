-- ============================================================================
-- Trend Engine – Initial Schema
-- ============================================================================

-- ── Custom Types ─────────────────────────────────────────────────────────────

create type public.platform as enum ('tiktok', 'instagram', 'youtube', 'snapchat', 'x');
create type public.niche as enum ('gaming', 'finance', 'tech', 'fashion', 'lifestyle', 'cooking', 'fitness', 'travel', 'productivity', 'beauty', 'sports', 'meme');
create type public.content_style as enum ('faceless', 'personality', 'curator');
create type public.tone as enum ('high_energy', 'educational', 'sarcastic', 'professional', 'inspirational', 'controversial', 'relaxed');
create type public.trend_momentum as enum ('early_trend', 'rising', 'exploding', 'peaking_now', 'saturated');
create type public.ai_output_type as enum ('hook', 'angle', 'script', 'caption', 'summary');
create type public.job_status as enum ('pending', 'running', 'completed', 'failed');
create type public.plan_tier as enum ('free', 'creator', 'pro');

-- ── Plans ────────────────────────────────────────────────────────────────────

create table public.plans (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  tier        public.plan_tier not null unique,
  price_monthly numeric(10,2) not null default 0,
  trend_limit integer not null default 50,
  ai_credits  integer not null default 10,
  video_tokens integer not null default 2,
  features    text[] not null default '{}'
);

alter table public.plans enable row level security;

create policy "Plans are readable by everyone"
  on public.plans for select
  using (true);

-- ── Profiles ─────────────────────────────────────────────────────────────────

create table public.profiles (
  id                   uuid primary key references auth.users on delete cascade,
  email                text not null,
  full_name            text,
  avatar_url           text,
  platforms            public.platform[] not null default '{}',
  niches               public.niche[] not null default '{}',
  content_style        public.content_style,
  tones                public.tone[] not null default '{}',
  onboarding_completed boolean not null default false,
  plan_id              uuid references public.plans(id),
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- ── User Quotas ──────────────────────────────────────────────────────────────

create table public.user_quotas (
  id                uuid primary key default gen_random_uuid(),
  user_id           uuid not null references public.profiles(id) on delete cascade unique,
  trends_used       integer not null default 0,
  trends_limit      integer not null default 50,
  ai_credits_used   integer not null default 0,
  ai_credits_limit  integer not null default 10,
  video_tokens_used integer not null default 0,
  video_tokens_limit integer not null default 2,
  reset_at          timestamptz not null default (now() + interval '30 days')
);

alter table public.user_quotas enable row level security;

create policy "Users can view own quota"
  on public.user_quotas for select
  using (auth.uid() = user_id);

create policy "Users can update own quota"
  on public.user_quotas for update
  using (auth.uid() = user_id);

-- ── Sources ──────────────────────────────────────────────────────────────────

create table public.sources (
  id          uuid primary key default gen_random_uuid(),
  platform    public.platform not null,
  external_id text not null,
  url         text not null,
  metadata    jsonb not null default '{}',
  created_at  timestamptz not null default now()
);

alter table public.sources enable row level security;

create policy "Sources are readable by authenticated users"
  on public.sources for select
  using (auth.role() = 'authenticated');

-- ── Trends ───────────────────────────────────────────────────────────────────

create table public.trends (
  id             uuid primary key default gen_random_uuid(),
  title          text not null,
  description    text not null default '',
  platform       public.platform not null,
  niches         public.niche[] not null default '{}',
  momentum       public.trend_momentum not null default 'early_trend',
  growth_percent numeric(10,2) not null default 0,
  thumbnail_url  text,
  source_id      uuid references public.sources(id),
  decay_score    numeric(4,3) not null default 1.0,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

alter table public.trends enable row level security;

create policy "Trends are readable by authenticated users"
  on public.trends for select
  using (auth.role() = 'authenticated');

-- ── Trend Items (time-series data) ───────────────────────────────────────────

create table public.trend_items (
  id         uuid primary key default gen_random_uuid(),
  trend_id   uuid not null references public.trends(id) on delete cascade,
  timestamp  timestamptz not null default now(),
  value      numeric not null default 0,
  metric     text not null default 'popularity'
);

alter table public.trend_items enable row level security;

create policy "Trend items are readable by authenticated users"
  on public.trend_items for select
  using (auth.role() = 'authenticated');

-- ── AI Outputs ───────────────────────────────────────────────────────────────

create table public.ai_outputs (
  id         uuid primary key default gen_random_uuid(),
  trend_id   uuid not null references public.trends(id) on delete cascade,
  user_id    uuid not null references public.profiles(id) on delete cascade,
  type       public.ai_output_type not null,
  content    text not null,
  metadata   jsonb not null default '{}',
  created_at timestamptz not null default now()
);

alter table public.ai_outputs enable row level security;

create policy "Users can view own AI outputs"
  on public.ai_outputs for select
  using (auth.uid() = user_id);

create policy "Users can create own AI outputs"
  on public.ai_outputs for insert
  with check (auth.uid() = user_id);

-- ── Jobs ─────────────────────────────────────────────────────────────────────

create table public.jobs (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references public.profiles(id) on delete cascade,
  type       text not null,
  status     public.job_status not null default 'pending',
  input      jsonb not null default '{}',
  result     jsonb,
  error      text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.jobs enable row level security;

create policy "Users can view own jobs"
  on public.jobs for select
  using (auth.uid() = user_id);

create policy "Users can create own jobs"
  on public.jobs for insert
  with check (auth.uid() = user_id);

-- ── Bookmarks ────────────────────────────────────────────────────────────────

create table public.bookmarks (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references public.profiles(id) on delete cascade,
  trend_id   uuid not null references public.trends(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique(user_id, trend_id)
);

alter table public.bookmarks enable row level security;

create policy "Users can view own bookmarks"
  on public.bookmarks for select
  using (auth.uid() = user_id);

create policy "Users can create own bookmarks"
  on public.bookmarks for insert
  with check (auth.uid() = user_id);

create policy "Users can delete own bookmarks"
  on public.bookmarks for delete
  using (auth.uid() = user_id);

-- ── Performance Indexes ──────────────────────────────────────────────────────

create index idx_user_quotas_user_id on public.user_quotas(user_id);
create index idx_trends_platform on public.trends(platform);
create index idx_trends_momentum on public.trends(momentum);
create index idx_trend_items_trend_id on public.trend_items(trend_id);
create index idx_ai_outputs_user_trend on public.ai_outputs(user_id, trend_id);
create index idx_bookmarks_user_id on public.bookmarks(user_id);
create index idx_jobs_user_status on public.jobs(user_id, status);

-- ── Trigger: Auto-create profile + quota on signup ───────────────────────────

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
declare
  free_plan_id uuid;
begin
  -- Get the free plan ID
  select id into free_plan_id from public.plans where tier = 'free' limit 1;

  -- Create profile
  insert into public.profiles (id, email, full_name, avatar_url, plan_id)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    new.raw_user_meta_data ->> 'avatar_url',
    free_plan_id
  );

  -- Create default quota based on free plan
  insert into public.user_quotas (user_id, trends_limit, ai_credits_limit, video_tokens_limit)
  values (
    new.id,
    coalesce((select trend_limit from public.plans where id = free_plan_id), 50),
    coalesce((select ai_credits from public.plans where id = free_plan_id), 10),
    coalesce((select video_tokens from public.plans where id = free_plan_id), 2)
  );

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ── Updated_at trigger ───────────────────────────────────────────────────────

create or replace function public.update_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_updated_at
  before update on public.profiles
  for each row execute function public.update_updated_at();

create trigger trends_updated_at
  before update on public.trends
  for each row execute function public.update_updated_at();

create trigger jobs_updated_at
  before update on public.jobs
  for each row execute function public.update_updated_at();

-- ── Seed Data: Plans ─────────────────────────────────────────────────────────

insert into public.plans (name, tier, price_monthly, trend_limit, ai_credits, video_tokens, features) values
  ('Free',        'free',    0,    50,   10,  2,   '{"5 trend reports","Basic AI hooks","1 platform"}'),
  ('Creator',     'creator', 19,   500,  100, 20,  '{"Unlimited trends","AI scripts","3 platforms","Priority support"}'),
  ('Creator Pro', 'pro',     49,   1000, 500, 50,  '{"Everything in Creator","Video production","API access","Custom prompts","Team sharing"}');
