create extension if not exists "pgcrypto";

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  source text default 'site',
  created_at timestamptz not null default now()
);

create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  goal text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.level_tests (
  id uuid primary key default gen_random_uuid(),
  email text,
  age_group text,
  answers jsonb not null,
  result text not null,
  created_at timestamptz not null default now()
);

alter table public.level_tests add column if not exists age_group text;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null default 'student' check (role in ('student', 'admin')),
  level text,
  goal text,
  created_at timestamptz not null default now()
);

create table if not exists public.student_courses (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  progress integer not null default 0 check (progress between 0 and 100),
  next_lesson_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.materials (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  type text not null,
  url text,
  created_at timestamptz not null default now()
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text,
  status text not null default 'pending' check (status in ('pending', 'done')),
  due_date date,
  created_at timestamptz not null default now()
);

create table if not exists public.lesson_history (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  lesson_date timestamptz not null,
  summary text,
  homework text,
  created_at timestamptz not null default now()
);

create table if not exists public.schedule_slots (
  id uuid primary key default gen_random_uuid(),
  starts_at timestamptz not null unique,
  availability_status text not null default 'available' check (availability_status in ('available', 'blocked')),
  blocked_note text,
  created_at timestamptz not null default now()
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  slot_id uuid not null references public.schedule_slots(id) on delete cascade,
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text not null,
  plan_id text,
  plan_name text,
  lesson_mode text,
  amount_due text,
  payment_method text not null,
  status text not null default 'processing' check (status in ('processing', 'confirmed', 'cancelled')),
  expires_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.admin_notes (
  id uuid primary key default gen_random_uuid(),
  content text not null,
  created_at timestamptz not null default now()
);

alter table public.schedule_slots add column if not exists availability_status text not null default 'available';
alter table public.schedule_slots add column if not exists blocked_note text;
alter table public.bookings add column if not exists expires_at timestamptz;
alter table public.bookings add column if not exists plan_id text;
alter table public.bookings add column if not exists plan_name text;
alter table public.bookings add column if not exists lesson_mode text;
alter table public.bookings add column if not exists amount_due text;

alter table public.leads enable row level security;
alter table public.contacts enable row level security;
alter table public.level_tests enable row level security;
alter table public.profiles enable row level security;
alter table public.student_courses enable row level security;
alter table public.materials enable row level security;
alter table public.tasks enable row level security;
alter table public.lesson_history enable row level security;
alter table public.schedule_slots enable row level security;
alter table public.bookings enable row level security;
alter table public.admin_notes enable row level security;

create policy "Public can insert leads"
on public.leads for insert to anon, authenticated
with check (true);

create policy "Public can insert contacts"
on public.contacts for insert to anon, authenticated
with check (true);

create policy "Public can insert level tests"
on public.level_tests for insert to anon, authenticated
with check (true);

create policy "Students can view own profile"
on public.profiles for select to authenticated
using (auth.uid() = id);

create policy "Students can view own courses"
on public.student_courses for select to authenticated
using (auth.uid() = student_id);

create policy "Students can view own tasks"
on public.tasks for select to authenticated
using (auth.uid() = student_id);

create policy "Students can view own lesson history"
on public.lesson_history for select to authenticated
using (auth.uid() = student_id);

create policy "Authenticated users can view materials"
on public.materials for select to authenticated
using (true);

create policy "Public can view schedule slots"
on public.schedule_slots for select to anon, authenticated
using (true);

create policy "Public can insert bookings"
on public.bookings for insert to anon, authenticated
with check (true);

create policy "Authenticated users can read notes"
on public.admin_notes for select to authenticated
using (true);
