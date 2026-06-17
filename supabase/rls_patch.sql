-- ============================================================
-- Morry Store — RLS Patch
-- Run this in Supabase SQL Editor if admin pages show empty data.
-- This grants authenticated users (your Clerk-logged-in admin)
-- full read/write access to products and orders.
-- ============================================================

-- Products: authenticated users can read ALL products (admin view)
create policy "Authenticated can read all products"
  on products for select
  to authenticated
  using (true);

-- Products: authenticated users can insert/update/delete (admin CRUD)
create policy "Authenticated can insert products"
  on products for insert
  to authenticated
  with check (true);

create policy "Authenticated can update products"
  on products for update
  to authenticated
  using (true);

create policy "Authenticated can delete products"
  on products for delete
  to authenticated
  using (true);

-- Orders: authenticated users can read and update all orders (admin view)
create policy "Authenticated can read all orders"
  on orders for select
  to authenticated
  using (true);

create policy "Authenticated can update orders"
  on orders for update
  to authenticated
  using (true);
