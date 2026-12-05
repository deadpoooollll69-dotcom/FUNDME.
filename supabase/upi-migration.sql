-- Run this once in Supabase: SQL Editor > New query > paste > Run.
-- Adds "pending" and "rejected" boosts and a place to keep the UPI reference number.
alter table public.boosts drop constraint if exists boosts_status_check;
alter table public.boosts add constraint boosts_status_check
  check (status in ('created','paid','demo','pending','rejected'));
alter table public.boosts add column if not exists upi_ref text;
create unique index if not exists boosts_upi_ref_key on public.boosts (upi_ref) where upi_ref is not null;
