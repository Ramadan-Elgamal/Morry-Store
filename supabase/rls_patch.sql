-- ============================================================
-- Morry Store — RLS Patch
-- Run this in Supabase SQL Editor if admin pages show empty data
-- or if creating/updating products or orders does nothing.
-- Since admin authentication is handled by Clerk at the app level,
-- requests from the frontend arrive at Supabase as anonymous/public.
-- This patch grants full CRUD access to products and orders.
-- ============================================================

-- Drop existing restricted policies if they exist
drop policy if exists "Authenticated can read all products" on products;
drop policy if exists "Authenticated can insert products" on products;
drop policy if exists "Authenticated can update products" on products;
drop policy if exists "Authenticated can delete products" on products;
drop policy if exists "Authenticated can read all orders" on orders;
drop policy if exists "Authenticated can update orders" on orders;

drop policy if exists "Public can read active products" on products;
drop policy if exists "Anyone can place an order" on orders;
drop policy if exists "Customers can view own order" on orders;

-- Products: full access (filtered and protected by Clerk in app)
create policy "Full access to products"
  on products for all
  using (true)
  with check (true);

-- Orders: full access (filtered and protected by Clerk in app)
create policy "Full access to orders"
  on orders for all
  using (true)
  with check (true);
