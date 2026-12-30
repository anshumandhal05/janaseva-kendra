-- Migration 002: Service Pictures & Supabase Storage Bucket
-- Safe to run on an existing database; does not delete existing services or data.

-- 1. Add image columns to public.services if they do not already exist
alter table public.services
  add column if not exists image_url text,
  add column if not exists image_path text,
  add column if not exists image_alt text;

-- 2. Create public storage bucket for service images
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'service-images',
  'service-images',
  true,
  5242880, -- 5 MB
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set
  public = true,
  file_size_limit = 5242880,
  allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp'];

-- 3. Storage RLS policies for service-images bucket
-- Public visitors can read/view service pictures
drop policy if exists "Public can view service images" on storage.objects;
create policy "Public can view service images"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'service-images');

-- Only logged-in admins listed in public.admin_users can upload service pictures
drop policy if exists "Admins can upload service images" on storage.objects;
create policy "Admins can upload service images"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'service-images'
    and public.is_admin()
  );

-- Only logged-in admins can update/replace service pictures
drop policy if exists "Admins can update service images" on storage.objects;
create policy "Admins can update service images"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'service-images'
    and public.is_admin()
  )
  with check (
    bucket_id = 'service-images'
    and public.is_admin()
  );

-- Only logged-in admins can delete service pictures
drop policy if exists "Admins can delete service images" on storage.objects;
create policy "Admins can delete service images"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'service-images'
    and public.is_admin()
  );
