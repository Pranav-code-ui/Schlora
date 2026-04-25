-- ─────────────────────────────────────────────────────────────────────────────
-- Schlora V2 — Initial Database Schema
-- Run this in: Supabase Dashboard → SQL Editor → New Query → Run
-- ─────────────────────────────────────────────────────────────────────────────

-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- ─── USERS & PROFILES ────────────────────────────────────────────────────────

-- Main users table (extends Supabase auth.users)
create table if not exists public.users (
  id            uuid primary key references auth.users(id) on delete cascade,
  email         text not null unique,
  role          text not null check (role in ('student', 'parent', 'admin')) default 'student',
  subscription_status text not null check (subscription_status in ('free', 'active', 'expired', 'cancelled')) default 'free',
  created_at    timestamptz not null default now()
);

-- Student profiles
create table if not exists public.student_profiles (
  id            uuid primary key default uuid_generate_v4(),
  user_id       uuid not null references public.users(id) on delete cascade unique,
  name          text not null,
  grade         int not null check (grade between 6 and 10),
  board         text not null,
  goals         text[] default '{}',
  daily_hours   numeric(3,1) default 1.5,
  onboarded     boolean default false,
  created_at    timestamptz not null default now()
);

-- Parent profiles
create table if not exists public.parent_profiles (
  id            uuid primary key default uuid_generate_v4(),
  user_id       uuid not null references public.users(id) on delete cascade unique,
  name          text not null,
  created_at    timestamptz not null default now()
);

-- Links parents to their children
create table if not exists public.parent_children (
  parent_id     uuid not null references public.parent_profiles(id) on delete cascade,
  student_id    uuid not null references public.student_profiles(id) on delete cascade,
  linked_at     timestamptz not null default now(),
  primary key (parent_id, student_id)
);

-- ─── CURRICULUM ──────────────────────────────────────────────────────────────

create table if not exists public.boards (
  id    uuid primary key default uuid_generate_v4(),
  name  text not null unique
);

create table if not exists public.subjects (
  id        uuid primary key default uuid_generate_v4(),
  board_id  uuid not null references public.boards(id) on delete cascade,
  grade     int not null check (grade between 6 and 10),
  name      text not null
);

create table if not exists public.chapters (
  id          uuid primary key default uuid_generate_v4(),
  subject_id  uuid not null references public.subjects(id) on delete cascade,
  name        text not null,
  "order"     int not null default 1
);

create table if not exists public.topics (
  id          uuid primary key default uuid_generate_v4(),
  chapter_id  uuid not null references public.chapters(id) on delete cascade,
  name        text not null,
  "order"     int not null default 1
);

-- ─── STUDY & TASKS ───────────────────────────────────────────────────────────

create table if not exists public.study_plans (
  id          uuid primary key default uuid_generate_v4(),
  student_id  uuid not null references public.student_profiles(id) on delete cascade,
  plan_data   jsonb not null,
  created_at  timestamptz not null default now()
);

create table if not exists public.daily_tasks (
  id            uuid primary key default uuid_generate_v4(),
  student_id    uuid not null references public.student_profiles(id) on delete cascade,
  topic_id      uuid references public.topics(id),
  topic_name    text,
  subject_name  text,
  date          date not null default current_date,
  status        text not null check (status in ('pending', 'completed', 'skipped')) default 'pending',
  carried_from  date,
  completed_at  timestamptz,
  created_at    timestamptz not null default now()
);

create table if not exists public.study_sessions (
  id                uuid primary key default uuid_generate_v4(),
  student_id        uuid not null references public.student_profiles(id) on delete cascade,
  topic_id          uuid references public.topics(id),
  topic_name        text,
  subject_name      text,
  started_at        timestamptz not null default now(),
  ended_at          timestamptz,
  duration_minutes  int
);

-- ─── ASSESSMENTS ─────────────────────────────────────────────────────────────

create table if not exists public.assessments (
  id              uuid primary key default uuid_generate_v4(),
  student_id      uuid not null references public.student_profiles(id) on delete cascade,
  type            text not null check (type in ('quiz', 'test', 'exam')),
  subject_name    text not null,
  topic_name      text not null,
  questions       jsonb not null default '[]',
  student_answers jsonb not null default '{}',
  score           int,
  total_marks     int,
  submitted_at    timestamptz,
  assigned_by     uuid references public.parent_profiles(id),
  created_at      timestamptz not null default now()
);

-- ─── GAMIFICATION ────────────────────────────────────────────────────────────

create table if not exists public.gamification (
  id              uuid primary key default uuid_generate_v4(),
  student_id      uuid not null references public.student_profiles(id) on delete cascade unique,
  xp_total        int not null default 0,
  current_streak  int not null default 0,
  longest_streak  int not null default 0,
  level           int not null default 1,
  badges          text[] default '{}',
  last_active     date,
  updated_at      timestamptz not null default now()
);

-- ─── SUBSCRIPTIONS ───────────────────────────────────────────────────────────

create table if not exists public.subscriptions (
  id                       uuid primary key default uuid_generate_v4(),
  user_id                  uuid not null references public.users(id) on delete cascade unique,
  plan                     text not null check (plan in ('basic', 'family', 'max')),
  children_count           int not null default 1,
  price                    int not null,
  status                   text not null check (status in ('active', 'expired', 'cancelled')) default 'active',
  razorpay_subscription_id text,
  razorpay_order_id        text,
  starts_at                timestamptz not null default now(),
  ends_at                  timestamptz,
  created_at               timestamptz not null default now()
);

-- ─── PUSH NOTIFICATIONS ──────────────────────────────────────────────────────

create table if not exists public.push_tokens (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid not null references public.users(id) on delete cascade,
  token       text not null unique,
  created_at  timestamptz not null default now()
);

-- ─────────────────────────────────────────────────────────────────────────────
-- INDEXES (for query performance)
-- ─────────────────────────────────────────────────────────────────────────────

create index if not exists idx_daily_tasks_student_date     on public.daily_tasks(student_id, date);
create index if not exists idx_assessments_student          on public.assessments(student_id);
create index if not exists idx_study_sessions_student       on public.study_sessions(student_id);
create index if not exists idx_subjects_board_grade         on public.subjects(board_id, grade);
create index if not exists idx_chapters_subject             on public.chapters(subject_id);
create index if not exists idx_topics_chapter               on public.topics(chapter_id);

-- ─────────────────────────────────────────────────────────────────────────────
-- ROW LEVEL SECURITY (RLS)
-- Students can only see their own data. Parents can see their children's data.
-- ─────────────────────────────────────────────────────────────────────────────

alter table public.users              enable row level security;
alter table public.student_profiles   enable row level security;
alter table public.parent_profiles    enable row level security;
alter table public.parent_children    enable row level security;
alter table public.study_plans        enable row level security;
alter table public.daily_tasks        enable row level security;
alter table public.study_sessions     enable row level security;
alter table public.assessments        enable row level security;
alter table public.gamification       enable row level security;
alter table public.subscriptions      enable row level security;
alter table public.push_tokens        enable row level security;

-- Curriculum is public read-only
alter table public.boards    enable row level security;
alter table public.subjects  enable row level security;
alter table public.chapters  enable row level security;
alter table public.topics    enable row level security;

create policy "Public can read boards"    on public.boards    for select using (true);
create policy "Public can read subjects"  on public.subjects  for select using (true);
create policy "Public can read chapters"  on public.chapters  for select using (true);
create policy "Public can read topics"    on public.topics    for select using (true);

-- Users can see/update their own user row
create policy "Users see own row"     on public.users for select using (auth.uid() = id);
create policy "Users update own row"  on public.users for update using (auth.uid() = id);

-- Students can see/update their own profile
create policy "Students see own profile"    on public.student_profiles for select using (auth.uid() = user_id);
create policy "Students update own profile" on public.student_profiles for update using (auth.uid() = user_id);
create policy "Students insert own profile" on public.student_profiles for insert with check (auth.uid() = user_id);

-- Parents can see their own profile
create policy "Parents see own profile"    on public.parent_profiles for select using (auth.uid() = user_id);
create policy "Parents update own profile" on public.parent_profiles for update using (auth.uid() = user_id);
create policy "Parents insert own profile" on public.parent_profiles for insert with check (auth.uid() = user_id);

-- Parents can see their children's profiles
create policy "Parents see children" on public.student_profiles for select
  using (
    exists (
      select 1 from public.parent_children pc
      join public.parent_profiles pp on pp.id = pc.parent_id
      where pp.user_id = auth.uid() and pc.student_id = student_profiles.id
    )
  );

-- Students see/manage their own tasks
create policy "Students see own tasks"    on public.daily_tasks for select using (
  exists (select 1 from public.student_profiles sp where sp.id = student_id and sp.user_id = auth.uid())
);
create policy "Students insert own tasks" on public.daily_tasks for insert with check (
  exists (select 1 from public.student_profiles sp where sp.id = student_id and sp.user_id = auth.uid())
);
create policy "Students update own tasks" on public.daily_tasks for update using (
  exists (select 1 from public.student_profiles sp where sp.id = student_id and sp.user_id = auth.uid())
);

-- Parents see their children's tasks
create policy "Parents see children tasks" on public.daily_tasks for select
  using (
    exists (
      select 1 from public.parent_children pc
      join public.parent_profiles pp on pp.id = pc.parent_id
      where pp.user_id = auth.uid() and pc.student_id = daily_tasks.student_id
    )
  );

-- Assessments
create policy "Students see own assessments" on public.assessments for select using (
  exists (select 1 from public.student_profiles sp where sp.id = student_id and sp.user_id = auth.uid())
);
create policy "Students insert own assessments" on public.assessments for insert with check (
  exists (select 1 from public.student_profiles sp where sp.id = student_id and sp.user_id = auth.uid())
);
create policy "Students update own assessments" on public.assessments for update using (
  exists (select 1 from public.student_profiles sp where sp.id = student_id and sp.user_id = auth.uid())
);

-- Parents see their children's assessments
create policy "Parents see children assessments" on public.assessments for select
  using (
    exists (
      select 1 from public.parent_children pc
      join public.parent_profiles pp on pp.id = pc.parent_id
      where pp.user_id = auth.uid() and pc.student_id = assessments.student_id
    )
  );

-- Gamification, sessions, plans — students see own
create policy "Students see own gamification"    on public.gamification    for select using (exists (select 1 from public.student_profiles sp where sp.id = student_id and sp.user_id = auth.uid()));
create policy "Students update own gamification" on public.gamification    for update using (exists (select 1 from public.student_profiles sp where sp.id = student_id and sp.user_id = auth.uid()));
create policy "Students insert own gamification" on public.gamification    for insert with check (exists (select 1 from public.student_profiles sp where sp.id = student_id and sp.user_id = auth.uid()));
create policy "Students see own sessions"        on public.study_sessions  for select using (exists (select 1 from public.student_profiles sp where sp.id = student_id and sp.user_id = auth.uid()));
create policy "Students insert own sessions"     on public.study_sessions  for insert with check (exists (select 1 from public.student_profiles sp where sp.id = student_id and sp.user_id = auth.uid()));
create policy "Students see own plans"           on public.study_plans     for select using (exists (select 1 from public.student_profiles sp where sp.id = student_id and sp.user_id = auth.uid()));

-- Subscriptions — users see own
create policy "Users see own subscription"    on public.subscriptions for select using (auth.uid() = user_id);
create policy "Users see own push tokens"     on public.push_tokens   for select using (auth.uid() = user_id);
create policy "Users insert own push tokens"  on public.push_tokens   for insert with check (auth.uid() = user_id);
