-- FundMe database. Paste this whole file into Supabase > SQL Editor > New query > Run.
-- Safe to run more than once.

-- ---------- tables ----------
create table if not exists public.startups (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  tagline text not null check (char_length(tagline) between 1 and 100),
  category text not null,
  city text not null check (char_length(city) between 1 and 40),
  stage text not null,
  about text not null check (char_length(about) between 60 and 1500),
  founder text not null check (char_length(founder) between 1 and 60),
  contact text not null default '' check (char_length(contact) <= 80),
  goal bigint not null check (goal >= 50000),
  min_ticket bigint not null check (min_ticket >= 1000),
  equity numeric not null check (equity >= 0.1 and equity <= 49),
  created_at timestamptz not null default now(),
  check (min_ticket <= goal)
);

create table if not exists public.pledges (
  id uuid primary key default gen_random_uuid(),
  startup_id uuid not null references public.startups(id) on delete cascade,
  investor_id uuid not null references auth.users(id) on delete cascade,
  investor_name text not null check (char_length(investor_name) between 1 and 60),
  amount bigint not null check (amount > 0),
  created_at timestamptz not null default now()
);
create index if not exists pledges_startup_idx on public.pledges (startup_id);

create table if not exists public.boosts (
  id uuid primary key default gen_random_uuid(),
  startup_id uuid not null references public.startups(id) on delete cascade,
  owner_id uuid not null references auth.users(id) on delete cascade,
  amount bigint not null check (amount >= 100),
  day date not null,
  status text not null default 'created' check (status in ('created','paid','demo','pending','rejected')),
  razorpay_order_id text unique,
  razorpay_payment_id text,
  upi_ref text,
  created_at timestamptz not null default now()
);
create unique index if not exists boosts_upi_ref_key on public.boosts (upi_ref) where upi_ref is not null;
create index if not exists boosts_day_idx on public.boosts (day, status);

-- ---------- row level security ----------
alter table public.startups enable row level security;
alter table public.pledges  enable row level security;
alter table public.boosts   enable row level security;

-- Startups: everyone can read. Owners add and remove their own.
drop policy if exists "startups are public" on public.startups;
create policy "startups are public" on public.startups for select using (true);
drop policy if exists "owners add their startup" on public.startups;
create policy "owners add their startup" on public.startups
  for insert to authenticated with check (owner_id = auth.uid());
drop policy if exists "owners remove their startup" on public.startups;
create policy "owners remove their startup" on public.startups
  for delete to authenticated using (owner_id = auth.uid());

-- Pledges: everyone can read. A logged-in person can pledge as themselves,
-- not to their own startup, and not below the startup's minimum.
drop policy if exists "pledges are public" on public.pledges;
create policy "pledges are public" on public.pledges for select using (true);
drop policy if exists "people pledge as themselves" on public.pledges;
create policy "people pledge as themselves" on public.pledges
  for insert to authenticated
  with check (
    investor_id = auth.uid()
    and exists (
      select 1 from public.startups s
      where s.id = startup_id and s.owner_id <> auth.uid() and amount >= s.min_ticket
    )
  );

-- Boosts: the public sees only confirmed boosts. Only the server (service role) writes them,
-- after checking the owner and the Razorpay payment.
drop policy if exists "confirmed boosts are public" on public.boosts;
create policy "confirmed boosts are public" on public.boosts
  for select using (status in ('paid','demo'));

-- Keep who-paid details private.
revoke select on public.pledges from anon, authenticated;
grant select (id, startup_id, investor_name, amount, created_at) on public.pledges to anon, authenticated;
revoke select on public.boosts from anon, authenticated;
grant select (id, startup_id, amount, day, status, created_at) on public.boosts to anon, authenticated;
