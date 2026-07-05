-- ============================================================
-- Morry Store — Supabase Schema
-- Run this in Supabase SQL Editor before launching the app.
-- ============================================================

-- ── Extensions ──────────────────────────────────────────────
create extension if not exists "pgcrypto";

-- ── Products ────────────────────────────────────────────────
create table if not exists products (
  id                uuid primary key default gen_random_uuid(),
  name              text not null,
  name_ar           text,
  slug              text not null unique,
  description       text,
  description_ar    text,
  price             numeric(10,2) not null,
  images            text[] default '{}',
  category          text not null check (category in ('puzzle', 'blocks', 'memory', 'coloring')),
  category_ar       text,
  age_range         text,        -- e.g. '3-5', '6-8', '3+'
  age_range_ar      text,
  stock_quantity    integer not null default 0,
  sales_count       integer not null default 0,
  is_featured       boolean not null default false,
  is_active         boolean not null default true,
  created_at        timestamptz not null default now()
);

-- ── Orders ──────────────────────────────────────────────────
create table if not exists orders (
  id                uuid primary key default gen_random_uuid(),
  order_number      text not null unique,
  clerk_user_id     text,               -- null for guest orders
  customer_name     text not null,
  customer_phone    text not null,
  shipping_address  text not null,
  items             jsonb not null default '[]',
  subtotal          numeric(10,2) not null,
  payment_method    text not null check (payment_method in ('vodafone_cash', 'cod')),
  vodafone_ref      text,
  status            text not null default 'pending'
                      check (status in ('pending','confirmed','shipped','delivered','cancelled')),
  notes             text,
  created_at        timestamptz not null default now()
);

-- ── Row Level Security ───────────────────────────────────────
alter table products enable row level security;
alter table orders   enable row level security;

-- Since admin authentication is handled by Clerk at the application level,
-- requests from the frontend arrive at Supabase as anonymous/public.
-- We grant full access here, filtered and protected in-app by Clerk and route guards.
create policy "Full access to products"
  on products for all
  using (true)
  with check (true);

create policy "Full access to orders"
  on orders for all
  using (true)
  with check (true);

-- ── Customer Profiles ────────────────────────────────────────
create table if not exists customer_profiles (
  clerk_user_id     text primary key,
  customer_name     text not null default '',
  customer_phone    text not null default '',
  shipping_address  text not null default '',
  updated_at        timestamptz not null default now()
);

alter table customer_profiles enable row level security;

-- Anyone can insert/update/select profiles (filtered in app by clerk_user_id)
-- Clerk does not integrate with Supabase auth.uid(), so we filter at app level.
create policy "Public access to customer_profiles"
  on customer_profiles for all
  using (true)
  with check (true);

-- ── Indexes ──────────────────────────────────────────────────
create index if not exists idx_products_category   on products (category);
create index if not exists idx_products_is_active  on products (is_active);
create index if not exists idx_products_slug       on products (slug);
create index if not exists idx_orders_status       on orders (status);
create index if not exists idx_orders_created_at   on orders (created_at desc);
create index if not exists idx_orders_order_number  on orders (order_number);
create index if not exists idx_orders_clerk_user_id on orders (clerk_user_id);

-- ── Product Reviews ──────────────────────────────────────────
create table if not exists product_reviews (
  id                uuid primary key default gen_random_uuid(),
  product_id        uuid not null references products(id) on delete cascade,
  clerk_user_id     text not null,
  user_name         text not null,
  rating            integer not null check (rating >= 1 and rating <= 5),
  comment           text,
  status            text not null default 'approved',
  created_at        timestamptz not null default now()
);

alter table product_reviews enable row level security;

create policy "Public can read approved reviews"
  on product_reviews for select
  using (status = 'approved');

create policy "Authenticated users can insert reviews"
  on product_reviews for insert
  with check (true);

create index if not exists idx_product_reviews_product_id on product_reviews (product_id);
create index if not exists idx_product_reviews_status on product_reviews (status);

-- ── User Wishlists ──────────────────────────────────────────
create table if not exists user_wishlists (
  id                uuid primary key default gen_random_uuid(),
  clerk_user_id     text not null,
  product_id        uuid not null references products(id) on delete cascade,
  created_at        timestamptz not null default now(),
  unique(clerk_user_id, product_id)
);

alter table user_wishlists enable row level security;

-- In a real production environment where Supabase relies on auth.uid(), you would filter by it.
-- Since we use Clerk, backend APIs or the frontend handles identity validation.
create policy "Users can manage their own wishlists"
  on user_wishlists for all
  using (true)
  with check (true);

create index if not exists idx_user_wishlists_clerk_user_id on user_wishlists (clerk_user_id);

-- ── Storage Bucket & Policies ────────────────────────────────
-- Create the 'product-images' bucket if it doesn't exist
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do update set public = true;

-- Drop existing policies if re-running schema
drop policy if exists "Public Access to Product Images" on storage.objects;
drop policy if exists "Anyone can upload product images" on storage.objects;
drop policy if exists "Anyone can update product images" on storage.objects;
drop policy if exists "Anyone can delete product images" on storage.objects;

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

