-- Migration 003: Status Override Expiry & Weekly Break Times
-- Safe to run on an existing database; does not delete existing settings, services, timings, or admin users.

-- 1. Extend site_settings (reusing existing status_override and closed_reason columns)
alter table public.site_settings
  add column if not exists status_override_until timestamptz null,
  add column if not exists status_override_scope text not null default 'indefinite',
  add column if not exists status_updated_at timestamptz null,
  add column if not exists status_updated_by uuid null;

-- Ensure status_override_scope only accepts valid values
do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'site_settings_status_override_scope_check'
  ) then
    alter table public.site_settings
      add constraint site_settings_status_override_scope_check
      check (status_override_scope in ('indefinite', 'until_logout', 'today', 'until_datetime'));
  end if;
end $$;

-- 2. Extend weekly_hours with break time support (one configurable break per day)
alter table public.weekly_hours
  add column if not exists break_enabled boolean not null default false,
  add column if not exists break_start text not null default '13:30',
  add column if not exists break_end text not null default '14:30',
  add column if not exists break_label text not null default 'Break';

-- 3. Reload PostgREST schema cache so new columns are available immediately
notify pgrst, 'reload schema';
