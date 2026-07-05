-- ============================================================
-- Morry Store — Supabase Storage Setup
-- Run this in Supabase SQL Editor to create the product-images
-- bucket and configure Row Level Security (RLS) policies.
-- ============================================================

-- 1. Create the 'product-images' bucket if it doesn't exist
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do update set public = true;

-- 2. Drop existing policies if any (to allow safe re-running)
drop policy if exists "Public Access to Product Images" on storage.objects;
drop policy if exists "Anyone can upload product images" on storage.objects;
drop policy if exists "Anyone can update product images" on storage.objects;
drop policy if exists "Anyone can delete product images" on storage.objects;

-- 4. Create RLS Policies for product-images bucket
-- Note: In this app, admin auth is handled by Clerk at the application level.
-- Therefore, requests from the frontend client arrive as the anonymous/public role.

-- Allow anyone to view images (Public read)
create policy "Public Access to Product Images"
  on storage.objects for select
  using (bucket_id = 'product-images');

-- Allow uploading images
create policy "Anyone can upload product images"
  on storage.objects for insert
  with check (bucket_id = 'product-images');

-- Allow updating images
create policy "Anyone can update product images"
  on storage.objects for update
  using (bucket_id = 'product-images');

-- Allow deleting images (for orphaned image cleanup)
create policy "Anyone can delete product images"
  on storage.objects for delete
  using (bucket_id = 'product-images');
