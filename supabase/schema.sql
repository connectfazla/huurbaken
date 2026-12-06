-- Leads from the Huurbaken website. Run once in the Supabase SQL editor.
create table if not exists public.leads (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  -- 'partial': only step 1 of the form (address, phone, consent). Call these too.
  stage         text not null default 'complete' check (stage in ('partial', 'complete')),
  name          text check (char_length(name) between 2 and 120),
  email         text check (char_length(email) <= 200),
  phone         text not null check (char_length(phone) <= 40),
  country       text not null check (country in ('NL', 'DE')),
  postcode      text not null,
  house_number  text not null,
  city          text,
  property_type text check (property_type in ('house', 'apartment', 'building', 'portfolio', 'other')),
  units         int  not null default 1 check (units between 1 and 999),
  occupancy     text check (occupancy in ('full', 'partial', 'vacant')),
  message       text check (char_length(message) <= 2000),
  lang          text not null check (lang in ('nl', 'en')),
  consent_at    timestamptz not null
);

-- Upgrading a table made from the earlier version of this file:
--   alter table public.leads add column if not exists stage text not null default 'complete' check (stage in ('partial', 'complete'));
--   alter table public.leads alter column name drop not null, alter column email drop not null,
--     alter column property_type drop not null, alter column occupancy drop not null;

-- Only the server (service role) writes or reads. No public access.
alter table public.leads enable row level security;
