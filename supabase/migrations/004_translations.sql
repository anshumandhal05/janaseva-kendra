-- Migration 004: Automatic Translation Cache & Status (English, Odia, Hindi)
-- Safe to run on an existing database; does not delete existing data.

alter table public.services
  add column if not exists translations jsonb not null default '{}'::jsonb,
  add column if not exists translation_status jsonb not null default '{}'::jsonb;

alter table public.site_settings
  add column if not exists translations jsonb not null default '{}'::jsonb,
  add column if not exists translation_status jsonb not null default '{}'::jsonb;

alter table public.weekly_hours
  add column if not exists translations jsonb not null default '{}'::jsonb;

notify pgrst, 'reload schema';
