-- Janaseva Kendra Initial Database Schema
-- Run this in the Supabase SQL Editor or via Supabase CLI migrations

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- 1. Admin Users table (links to Supabase Auth users)
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  role text not null default 'admin' check (role in ('admin', 'super_admin')),
  created_at timestamptz not null default now()
);

-- Helper function to check if the current authenticated user is an authorized admin
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
$$;

-- Updated_at trigger helper
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 2. Services table
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  category text not null,
  short_description text not null,
  full_description text not null,
  price numeric(10, 2) not null default 0 check (price >= 0),
  price_note text not null default '',
  processing_time text not null,
  required_documents jsonb not null default '[]'::jsonb,
  important_notes text not null default '',
  icon text not null default 'FileText',
  is_active boolean not null default true,
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_services_active_sort on public.services (is_active, sort_order, name);
create index if not exists idx_services_category on public.services (category);
create index if not exists idx_services_slug on public.services (slug);

drop trigger if exists trg_services_updated_at on public.services;
create trigger trg_services_updated_at
  before update on public.services
  for each row execute function public.set_updated_at();

-- 3. Site Settings table (single-row configuration)
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  kendra_name text not null,
  tagline text not null,
  place text not null,
  address text not null,
  phone text not null,
  whatsapp_number text not null,
  email text not null,
  google_maps_link text not null,
  notice_text text not null default '',
  notice_visible boolean not null default false,
  status_override text not null default 'auto' check (status_override in ('auto', 'force_open', 'force_closed')),
  closed_reason text not null default '',
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_site_settings_updated_at on public.site_settings;
create trigger trg_site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();

-- 4. Weekly Hours table (0 = Sunday .. 6 = Saturday)
create table if not exists public.weekly_hours (
  id serial primary key,
  day_of_week integer not null unique check (day_of_week >= 0 and day_of_week <= 6),
  day_name text not null,
  open_time text not null default '09:30',
  close_time text not null default '19:00',
  is_holiday boolean not null default false,
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_weekly_hours_updated_at on public.weekly_hours;
create trigger trg_weekly_hours_updated_at
  before update on public.weekly_hours
  for each row execute function public.set_updated_at();

-- 5. Enquiries table
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  service_id uuid references public.services(id) on delete set null,
  service_name text not null,
  message text not null default '',
  status text not null default 'new' check (status in ('new', 'contacted', 'completed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_enquiries_created_at on public.enquiries (created_at desc);
create index if not exists idx_enquiries_status on public.enquiries (status);

drop trigger if exists trg_enquiries_updated_at on public.enquiries;
create trigger trg_enquiries_updated_at
  before update on public.enquiries
  for each row execute function public.set_updated_at();

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================

alter table public.admin_users enable row level security;
alter table public.services enable row level security;
alter table public.site_settings enable row level security;
alter table public.weekly_hours enable row level security;
alter table public.enquiries enable row level security;

-- admin_users policies
drop policy if exists "Users can check own admin status" on public.admin_users;
create policy "Users can check own admin status"
  on public.admin_users for select
  to authenticated
  using (user_id = auth.uid());

-- services policies
drop policy if exists "Public can read active services" on public.services;
create policy "Public can read active services"
  on public.services for select
  to anon, authenticated
  using (is_active = true or public.is_admin());

drop policy if exists "Admins can insert services" on public.services;
create policy "Admins can insert services"
  on public.services for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admins can update services" on public.services;
create policy "Admins can update services"
  on public.services for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete services" on public.services;
create policy "Admins can delete services"
  on public.services for delete
  to authenticated
  using (public.is_admin());

-- site_settings policies
drop policy if exists "Public can read site settings" on public.site_settings;
create policy "Public can read site settings"
  on public.site_settings for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can insert site settings" on public.site_settings;
create policy "Admins can insert site settings"
  on public.site_settings for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admins can update site settings" on public.site_settings;
create policy "Admins can update site settings"
  on public.site_settings for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- weekly_hours policies
drop policy if exists "Public can read weekly hours" on public.weekly_hours;
create policy "Public can read weekly hours"
  on public.weekly_hours for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can insert weekly hours" on public.weekly_hours;
create policy "Admins can insert weekly hours"
  on public.weekly_hours for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admins can update weekly hours" on public.weekly_hours;
create policy "Admins can update weekly hours"
  on public.weekly_hours for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- enquiries policies
drop policy if exists "Public can submit enquiries" on public.enquiries;
create policy "Public can submit enquiries"
  on public.enquiries for insert
  to anon, authenticated
  with check (status = 'new');

drop policy if exists "Admins can read enquiries" on public.enquiries;
create policy "Admins can read enquiries"
  on public.enquiries for select
  to authenticated
  using (public.is_admin());

drop policy if exists "Admins can update enquiries" on public.enquiries;
create policy "Admins can update enquiries"
  on public.enquiries for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete enquiries" on public.enquiries;
create policy "Admins can delete enquiries"
  on public.enquiries for delete
  to authenticated
  using (public.is_admin());
