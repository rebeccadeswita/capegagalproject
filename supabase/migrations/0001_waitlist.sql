-- Waitlist for the capegagalproject pilot.
-- Run once in Supabase: SQL Editor > New query > paste > Run.

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 80),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 200),
  goal text check (char_length(goal) <= 280),
  lang text not null default 'id' check (lang in ('id', 'en')),
  constraint waitlist_email_unique unique (email)
);

-- Row Level Security: visitors may add themselves, but nobody can read,
-- change or delete the list through the public key. You see it in the
-- Supabase Table Editor.
alter table public.waitlist enable row level security;

drop policy if exists "Anyone can join the waitlist" on public.waitlist;
create policy "Anyone can join the waitlist"
  on public.waitlist for insert
  to anon, authenticated
  with check (true);
