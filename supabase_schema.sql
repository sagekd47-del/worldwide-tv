-- OTF〆 ONLY THE FAMILY — Supabase schema
-- Run in Supabase SQL Editor. Public users may submit applications.
create extension if not exists pgcrypto;

create table if not exists public.otf_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
create table if not exists public.recruitment_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  age int not null check (age between 13 and 80),
  pubg_username text not null,
  pubg_uid text not null,
  country text not null,
  whatsapp text not null,
  preferred_role text not null,
  current_tier text,
  previous_clan text,
  motivation text not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);
create table if not exists public.public_announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  published boolean not null default false,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);
create table if not exists public.otf_members (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  pubg_username text not null,
  pubg_uid text,
  role text not null default 'member' check (role in ('member')),
  created_at timestamptz not null default now()
);

create or replace function public.is_otf_founder()
returns boolean language sql stable security definer
set search_path = public
as $$ select exists(select 1 from public.otf_admins where user_id = auth.uid()); $$;

alter table public.otf_admins enable row level security;
alter table public.recruitment_applications enable row level security;
alter table public.public_announcements enable row level security;
alter table public.otf_members enable row level security;

drop policy if exists "Founder can view own admin record" on public.otf_admins;
create policy "Founder can view own admin record" on public.otf_admins for select to authenticated using (user_id = auth.uid());

drop policy if exists "Anyone can submit recruitment application" on public.recruitment_applications;
create policy "Anyone can submit recruitment application" on public.recruitment_applications for insert to anon, authenticated with check (status = 'pending');
drop policy if exists "Founder manages applications" on public.recruitment_applications;
create policy "Founder manages applications" on public.recruitment_applications for all to authenticated using (public.is_otf_founder()) with check (public.is_otf_founder());

drop policy if exists "Public reads published announcements" on public.public_announcements;
create policy "Public reads published announcements" on public.public_announcements for select to anon, authenticated using (published = true);
drop policy if exists "Founder manages announcements" on public.public_announcements;
create policy "Founder manages announcements" on public.public_announcements for all to authenticated using (public.is_otf_founder()) with check (public.is_otf_founder());

drop policy if exists "Members read own member record" on public.otf_members;
create policy "Members read own member record" on public.otf_members for select to authenticated using (user_id = auth.uid() or public.is_otf_founder());
drop policy if exists "Founder manages members" on public.otf_members;
create policy "Founder manages members" on public.otf_members for all to authenticated using (public.is_otf_founder()) with check (public.is_otf_founder());

-- IMPORTANT: After creating your Founder login in Supabase Authentication,
-- add ONLY that user's UUID here (replace UUID). Never add a public sign-up flow for admins.
-- insert into public.otf_admins(user_id) values ('YOUR-FOUNDER-AUTH-USER-UUID');
