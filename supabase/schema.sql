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
  slug              text not null unique,
  description       text,
  price             numeric(10,2) not null,
  images            text[] default '{}',
  category          text not null check (category in ('puzzle', 'blocks', 'memory', 'coloring')),
  age_range         text,        -- e.g. '3-5', '6-8', '3+'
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

-- Products: anyone can read active products
create policy "Public can read active products"
  on products for select
  using (is_active = true);

-- Products: service role (admin) can do anything
-- (Supabase service role bypasses RLS automatically)

-- Orders: anyone can insert a new order
create policy "Anyone can place an order"
  on orders for insert
  with check (true);

-- Orders: service role only can select/update orders
-- (handled automatically by Supabase service role for admin operations)

-- ── Indexes ──────────────────────────────────────────────────
create index if not exists idx_products_category  on products (category);
create index if not exists idx_products_is_active on products (is_active);
create index if not exists idx_products_slug      on products (slug);
create index if not exists idx_orders_status      on orders (status);
create index if not exists idx_orders_created_at  on orders (created_at desc);
