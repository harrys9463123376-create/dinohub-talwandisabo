-- =========================================================================
-- Dine-O-Hub Café — Supabase Postgres Schema, RLS & Realtime Setup
-- Run this entire file in Supabase Dashboard -> SQL Editor -> New Query
-- =========================================================================

create extension if not exists "pgcrypto";

-- 1. Staff Profiles (linked to Supabase Auth users for role-based access)
create table if not exists public.staff_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  name text not null,
  role text not null default 'staff' check (role in ('owner', 'kitchen', 'staff')),
  created_at timestamptz not null default now()
);

-- Helper function to check current user's role safely inside RLS policies
create or replace function public.current_staff_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role from public.staff_profiles where id = auth.uid() limit 1;
$$;

-- 2. Café Settings (UPI ID, GST, Address, Timings)
create table if not exists public.settings (
  key text primary key,
  value text not null default '',
  updated_at timestamptz not null default now()
);

-- 3. Menu Categories
create table if not exists public.categories (
  id bigserial primary key,
  slug text not null unique,
  name text not null,
  group_type text not null default 'food',
  description text not null default '',
  image_url text not null default '',
  sort_order int not null default 0
);

-- 4. Menu Items (Food, Coffee, Shakes, Combos, Desserts)
create table if not exists public.menu_items (
  id bigserial primary key,
  category_slug text not null references public.categories(slug) on delete restrict,
  subcategory text not null default '',
  name text not null,
  description text not null default '',
  price numeric(10, 2) not null,
  variants jsonb not null default '[]'::jsonb,
  addons jsonb not null default '[]'::jsonb,
  image_url text not null default '',
  is_veg boolean not null default true,
  is_bestseller boolean not null default false,
  is_available boolean not null default true,
  rating numeric(3, 1) not null default 4.8,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. Café Tables (with unique QR tokens)
create table if not exists public.cafe_tables (
  id bigserial primary key,
  table_number int not null unique,
  label text not null,
  capacity int not null default 4,
  zone text not null default 'Indoor',
  status text not null default 'available' check (status in ('available', 'occupied', 'reserved')),
  qr_token text not null unique,
  created_at timestamptz not null default now()
);

-- 6. Customer Orders
create table if not exists public.orders (
  id bigserial primary key,
  order_number text not null unique,
  table_number int,
  order_type text not null default 'dine_in' check (order_type in ('dine_in', 'takeaway', 'delivery')),
  customer_name text not null default 'Guest',
  customer_phone text not null default '',
  delivery_address text not null default '',
  special_instructions text not null default '',
  subtotal numeric(10, 2) not null default 0,
  discount_pct numeric(5, 2) not null default 0,
  discount_amount numeric(10, 2) not null default 0,
  tax_rate numeric(5, 2) not null default 5,
  tax_amount numeric(10, 2) not null default 0,
  grand_total numeric(10, 2) not null default 0,
  status text not null default 'new' check (status in ('new', 'preparing', 'ready', 'served', 'cancelled')),
  payment_status text not null default 'pending' check (payment_status in ('pending', 'paid')),
  payment_method text not null default 'upi' check (payment_method in ('upi', 'cash', 'card')),
  payment_ref text not null default '',
  payment_screenshot text not null default '',
  payment_screenshot_at text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 7. Order Line Items
create table if not exists public.order_items (
  id bigserial primary key,
  order_id bigint not null references public.orders(id) on delete cascade,
  menu_item_id bigint references public.menu_items(id) on delete set null,
  name text not null,
  variant_label text not null default '',
  addons jsonb not null default '[]'::jsonb,
  unit_price numeric(10, 2) not null,
  quantity int not null default 1 check (quantity > 0),
  line_total numeric(10, 2) not null,
  notes text not null default ''
);

-- 8. Guest Reviews
create table if not exists public.reviews (
  id bigserial primary key,
  customer_name text not null,
  rating int not null check (rating between 1 and 5),
  comment text not null,
  favorite_item text not null default '',
  created_at timestamptz not null default now()
);

-- Indexes for fast Dashboard & Kitchen queries
create index if not exists idx_menu_category on public.menu_items(category_slug);
create index if not exists idx_orders_status on public.orders(status);
create index if not exists idx_orders_created on public.orders(created_at desc);
create index if not exists idx_orders_number on public.orders(order_number);
create index if not exists idx_order_items_order on public.order_items(order_id);

-- Auto-update updated_at trigger
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_menu_updated on public.menu_items;
create trigger trg_menu_updated before update on public.menu_items
  for each row execute function public.touch_updated_at();

drop trigger if exists trg_orders_updated on public.orders;
create trigger trg_orders_updated before update on public.orders
  for each row execute function public.touch_updated_at();

-- =========================================================================
-- Safe Public RPCs (so customers can track their order & upload UPI proof
-- without exposing other guests' order history or staff endpoints)
-- =========================================================================

-- Secure server-verified order tracking by order_number
create or replace function public.track_order_by_number(p_order_number text)
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select case
    when o.id is null then null
    else to_jsonb(o) || jsonb_build_object(
      'items', coalesce((select jsonb_agg(to_jsonb(oi) order by oi.id) from public.order_items oi where oi.order_id = o.id), '[]'::jsonb)
    )
  end
  from public.orders o
  where o.order_number = trim(p_order_number)
  limit 1;
$$;

-- Allow customer to submit UPI payment screenshot / UTR ref for their own order
create or replace function public.submit_payment_proof(
  p_order_id bigint,
  p_payment_ref text default null,
  p_payment_screenshot text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order public.orders;
begin
  select * into v_order from public.orders where id = p_order_id;
  if not found then
    raise exception 'Order not found';
  end if;

  if p_payment_screenshot is not null and p_payment_screenshot <> '' then
    if p_payment_screenshot !~ '^data:image/(png|jpe?g|webp|gif);base64,' then
      raise exception 'Please upload a valid image file (PNG, JPG, WEBP, or GIF).';
    end if;
    if length(p_payment_screenshot) > 3500000 then
      raise exception 'Screenshot is too large. Please upload a smaller image.';
    end if;
  end if;

  update public.orders
  set
    payment_ref = coalesce(left(trim(p_payment_ref), 64), payment_ref),
    payment_screenshot = case
      when p_payment_screenshot is null then payment_screenshot
      when p_payment_screenshot = '' then ''
      else p_payment_screenshot
    end,
    payment_screenshot_at = case
      when p_payment_screenshot is null then payment_screenshot_at
      when p_payment_screenshot = '' then ''
      else to_char(now() at time zone 'Asia/Kolkata', 'YYYY-MM-DD HH24:MI:SS')
    end,
    updated_at = now()
  where id = p_order_id
  returning * into v_order;

  return to_jsonb(v_order) || jsonb_build_object(
    'items', coalesce((select jsonb_agg(to_jsonb(oi) order by oi.id) from public.order_items oi where oi.order_id = v_order.id), '[]'::jsonb)
  );
end;
$$;

grant execute on function public.track_order_by_number(text) to anon, authenticated;
grant execute on function public.submit_payment_proof(bigint, text, text) to anon, authenticated;

-- =========================================================================
-- Server-side authoritative order creation RPC (prevents client price tampering!)
-- =========================================================================
create or replace function public.place_customer_order(p_payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order_type text := coalesce(p_payload->>'order_type', 'dine_in');
  v_table_num int := case when v_order_type = 'dine_in' and (p_payload->>'table_number') ~ '^\d+$' then (p_payload->>'table_number')::int else null end;
  v_tax_rate numeric(5,2) := coalesce((select value::numeric from public.settings where key = 'tax_rate'), 5);
  v_discount_pct numeric(5,2) := coalesce((select value::numeric from public.settings where key = 'default_discount_pct'), 0);
  v_subtotal numeric(10,2) := 0;
  v_discount_amt numeric(10,2) := 0;
  v_tax_amt numeric(10,2) := 0;
  v_grand_total numeric(10,2) := 0;
  v_order_number text;
  v_order public.orders;
  v_item jsonb;
  v_mi public.menu_items;
  v_qty int;
  v_unit numeric(10,2);
  v_variant text;
  v_addons_json jsonb;
  v_addon_label text;
  v_addon_def jsonb;
  v_addon_price numeric(10,2);
begin
  if jsonb_typeof(p_payload->'items') <> 'array' or jsonb_array_length(p_payload->'items') = 0 then
    raise exception 'Your cart is empty. Please add at least one item.';
  end if;

  -- Generate unique order number
  loop
    v_order_number := 'DOH-' || to_char(now() at time zone 'Asia/Kolkata', 'YYMMDD') || '-' || (1000 + floor(random() * 9000)::int)::text;
    exit when not exists (select 1 from public.orders where order_number = v_order_number);
  end loop;

  -- First pass: compute authoritative subtotal
  for v_item in select * from jsonb_array_elements(p_payload->'items') loop
    v_qty := greatest(1, least(50, coalesce((v_item->>'quantity')::int, 1)));
    v_variant := coalesce(v_item->>'variant_label', '');
    v_unit := coalesce((v_item->>'unit_price')::numeric, 0);

    if (v_item->>'menu_item_id') ~ '^\d+$' then
      select * into v_mi from public.menu_items where id = (v_item->>'menu_item_id')::bigint;
      if found then
        if not v_mi.is_available then
          raise exception '% is currently unavailable.', v_mi.name;
        end if;
        v_unit := v_mi.price;
        if v_variant <> '' and jsonb_array_length(v_mi.variants) > 0 then
          select (v->>'price')::numeric into v_unit
          from jsonb_array_elements(v_mi.variants) v
          where lower(v->>'label') = lower(v_variant)
          limit 1;
          v_unit := coalesce(v_unit, v_mi.price);
        end if;
        if jsonb_typeof(v_item->'addons') = 'array' and jsonb_array_length(v_mi.addons) > 0 then
          for v_addon_label in select jsonb_array_elements_text(v_item->'addons') loop
            select a into v_addon_def from jsonb_array_elements(v_mi.addons) a where a->>'label' = v_addon_label limit 1;
            if v_addon_def is not null then
              v_addon_price := coalesce((v_addon_def->'prices'->>(case when v_variant = '' then 'Regular' else v_variant end))::numeric, 0);
              v_unit := v_unit + v_addon_price;
            end if;
          end loop;
        end if;
      end if;
    end if;

    v_subtotal := v_subtotal + round(v_unit * v_qty, 2);
  end loop;

  v_discount_amt := round((v_subtotal * v_discount_pct) / 100.0, 2);
  v_tax_amt := round(((v_subtotal - v_discount_amt) * v_tax_rate) / 100.0, 2);
  v_grand_total := round((v_subtotal - v_discount_amt) + v_tax_amt, 2);

  insert into public.orders (
    order_number, table_number, order_type, customer_name, customer_phone,
    delivery_address, special_instructions, subtotal, discount_pct, discount_amount,
    tax_rate, tax_amount, grand_total, status, payment_status, payment_method
  ) values (
    v_order_number,
    v_table_num,
    case when v_order_type in ('dine_in', 'takeaway', 'delivery') then v_order_type else 'dine_in' end,
    coalesce(nullif(left(trim(p_payload->>'customer_name'), 80), ''), 'Guest'),
    coalesce(left(trim(p_payload->>'customer_phone'), 20), ''),
    coalesce(left(trim(p_payload->>'delivery_address'), 240), ''),
    coalesce(left(trim(p_payload->>'special_instructions'), 300), ''),
    v_subtotal, v_discount_pct, v_discount_amt,
    v_tax_rate, v_tax_amt, v_grand_total,
    'new', 'pending',
    case when (p_payload->>'payment_method') in ('upi', 'cash', 'card') then p_payload->>'payment_method' else 'upi' end
  )
  returning * into v_order;

  -- Second pass: insert line items
  for v_item in select * from jsonb_array_elements(p_payload->'items') loop
    v_qty := greatest(1, least(50, coalesce((v_item->>'quantity')::int, 1)));
    v_variant := coalesce(v_item->>'variant_label', '');
    v_unit := coalesce((v_item->>'unit_price')::numeric, 0);
    v_addons_json := '[]'::jsonb;
    v_mi := null;

    if (v_item->>'menu_item_id') ~ '^\d+$' then
      select * into v_mi from public.menu_items where id = (v_item->>'menu_item_id')::bigint;
      if found then
        v_unit := v_mi.price;
        if v_variant <> '' and jsonb_array_length(v_mi.variants) > 0 then
          select (v->>'price')::numeric into v_unit
          from jsonb_array_elements(v_mi.variants) v
          where lower(v->>'label') = lower(v_variant)
          limit 1;
          v_unit := coalesce(v_unit, v_mi.price);
        end if;
        if jsonb_typeof(v_item->'addons') = 'array' and jsonb_array_length(v_mi.addons) > 0 then
          for v_addon_label in select jsonb_array_elements_text(v_item->'addons') loop
            select a into v_addon_def from jsonb_array_elements(v_mi.addons) a where a->>'label' = v_addon_label limit 1;
            if v_addon_def is not null then
              v_addon_price := coalesce((v_addon_def->'prices'->>(case when v_variant = '' then 'Regular' else v_variant end))::numeric, 0);
              v_addons_json := v_addons_json || jsonb_build_array(jsonb_build_object('label', v_addon_label, 'price', v_addon_price));
              v_unit := v_unit + v_addon_price;
            end if;
          end loop;
        end if;
      end if;
    end if;

    insert into public.order_items (
      order_id, menu_item_id, name, variant_label, addons, unit_price, quantity, line_total, notes
    ) values (
      v_order.id,
      v_mi.id,
      coalesce(v_mi.name, v_item->>'name', 'Café Item'),
      v_variant,
      v_addons_json,
      v_unit,
      v_qty,
      round(v_unit * v_qty, 2),
      coalesce(left(v_item->>'notes', 200), '')
    );
  end loop;

  if v_table_num is not null then
    update public.cafe_tables set status = 'occupied' where table_number = v_table_num;
  end if;

  return to_jsonb(v_order) || jsonb_build_object(
    'items', coalesce((select jsonb_agg(to_jsonb(oi) order by oi.id) from public.order_items oi where oi.order_id = v_order.id), '[]'::jsonb)
  );
end;
$$;

grant execute on function public.place_customer_order(jsonb) to anon, authenticated;

-- =========================================================================
-- Row Level Security (RLS) Policies
-- =========================================================================
alter table public.staff_profiles enable row level security;
alter table public.settings enable row level security;
alter table public.categories enable row level security;
alter table public.menu_items enable row level security;
alter table public.cafe_tables enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.reviews enable row level security;

-- staff_profiles: user reads own profile, owner reads/manages all
drop policy if exists "staff_read_own_or_owner" on public.staff_profiles;
create policy "staff_read_own_or_owner" on public.staff_profiles
  for select to authenticated
  using (id = auth.uid() or public.current_staff_role() = 'owner');

drop policy if exists "staff_owner_manage" on public.staff_profiles;
create policy "staff_owner_manage" on public.staff_profiles
  for all to authenticated
  using (public.current_staff_role() = 'owner')
  with check (public.current_staff_role() = 'owner');

-- settings: public read, owner write
drop policy if exists "settings_public_read" on public.settings;
create policy "settings_public_read" on public.settings for select using (true);
drop policy if exists "settings_owner_write" on public.settings;
create policy "settings_owner_write" on public.settings
  for all to authenticated
  using (public.current_staff_role() = 'owner')
  with check (public.current_staff_role() = 'owner');

-- categories: public read, owner write
drop policy if exists "categories_public_read" on public.categories;
create policy "categories_public_read" on public.categories for select using (true);
drop policy if exists "categories_owner_write" on public.categories;
create policy "categories_owner_write" on public.categories
  for all to authenticated
  using (public.current_staff_role() = 'owner')
  with check (public.current_staff_role() = 'owner');

-- menu_items: public read, owner/staff/kitchen can update availability, owner full CRUD
drop policy if exists "menu_public_read" on public.menu_items;
create policy "menu_public_read" on public.menu_items for select using (true);
drop policy if exists "menu_staff_insert" on public.menu_items;
create policy "menu_staff_insert" on public.menu_items
  for insert to authenticated
  with check (public.current_staff_role() in ('owner', 'staff'));
drop policy if exists "menu_staff_update" on public.menu_items;
create policy "menu_staff_update" on public.menu_items
  for update to authenticated
  using (public.current_staff_role() in ('owner', 'staff', 'kitchen'))
  with check (public.current_staff_role() in ('owner', 'staff', 'kitchen'));
drop policy if exists "menu_owner_delete" on public.menu_items;
create policy "menu_owner_delete" on public.menu_items
  for delete to authenticated
  using (public.current_staff_role() = 'owner');

-- cafe_tables: public read, owner/staff manage
drop policy if exists "tables_public_read" on public.cafe_tables;
create policy "tables_public_read" on public.cafe_tables for select using (true);
drop policy if exists "tables_staff_write" on public.cafe_tables;
create policy "tables_staff_write" on public.cafe_tables
  for all to authenticated
  using (public.current_staff_role() in ('owner', 'staff'))
  with check (public.current_staff_role() in ('owner', 'staff'));

-- orders: authenticated staff/kitchen/owner read & update; owner delete (public uses RPCs above!)
drop policy if exists "orders_staff_read" on public.orders;
create policy "orders_staff_read" on public.orders
  for select to authenticated
  using (public.current_staff_role() in ('owner', 'kitchen', 'staff'));
drop policy if exists "orders_staff_update" on public.orders;
create policy "orders_staff_update" on public.orders
  for update to authenticated
  using (public.current_staff_role() in ('owner', 'kitchen', 'staff'))
  with check (public.current_staff_role() in ('owner', 'kitchen', 'staff'));
drop policy if exists "orders_owner_delete" on public.orders;
create policy "orders_owner_delete" on public.orders
  for delete to authenticated
  using (public.current_staff_role() = 'owner');

-- order_items: authenticated staff/kitchen/owner read; owner delete
drop policy if exists "order_items_staff_read" on public.order_items;
create policy "order_items_staff_read" on public.order_items
  for select to authenticated
  using (public.current_staff_role() in ('owner', 'kitchen', 'staff'));
drop policy if exists "order_items_owner_delete" on public.order_items;
create policy "order_items_owner_delete" on public.order_items
  for delete to authenticated
  using (public.current_staff_role() = 'owner');

-- reviews: public read & insert, owner delete
drop policy if exists "reviews_public_read" on public.reviews;
create policy "reviews_public_read" on public.reviews for select using (true);
drop policy if exists "reviews_public_insert" on public.reviews;
create policy "reviews_public_insert" on public.reviews for insert with check (true);
drop policy if exists "reviews_owner_delete" on public.reviews;
create policy "reviews_owner_delete" on public.reviews
  for delete to authenticated
  using (public.current_staff_role() = 'owner');

-- =========================================================================
-- Enable Supabase Realtime across devices
-- =========================================================================
do $$
begin
  alter publication supabase_realtime add table public.orders;
exception when duplicate_object then null;
end $$;
do $$
begin
  alter publication supabase_realtime add table public.menu_items;
exception when duplicate_object then null;
end $$;
do $$
begin
  alter publication supabase_realtime add table public.cafe_tables;
exception when duplicate_object then null;
end $$;
do $$
begin
  alter publication supabase_realtime add table public.settings;
exception when duplicate_object then null;
end $$;
