-- Leads from the Huurbaken website. Run once in the Supabase SQL editor.
create table if not exists public.leads (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  name          text not null check (char_length(name) between 2 and 120),
  email         text not null check (char_length(email) <= 200),
  phone         text not null check (char_length(phone) <= 40),
  country       text not null check (country in ('NL', 'DE')),
  postcode      text not null,
  house_number  text not null,
  city          text,
  property_type text not null check (property_type in ('house', 'apartment', 'building', 'portfolio', 'other')),
  units         int  not null default 1 check (units between 1 and 999),
  occupancy     text not null check (occupancy in ('full', 'partial', 'vacant')),
  message       text check (char_length(message) <= 2000),
  lang          text not null check (lang in ('nl', 'en')),
  consent_at    timestamptz not null
);

-- Only the server (service role) writes or reads. No public access.
alter table public.leads enable row level security;
