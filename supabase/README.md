# Connect Dine-O-Hub to Supabase (3-Minute Setup)

Once you complete these 4 steps, **every customer phone, table QR, kitchen tablet, and owner laptop** shares the exact same persistent cloud database in real time — keeping your existing website design unchanged!

## 1. Create a Free Supabase Project
1. Go to [supabase.com](https://supabase.com) → **New Project**.
2. Pick a project name (e.g. `dineohub-talwandisabo`), a strong database password, and the nearest region (**Mumbai / South Asia**).

## 2. Run Schema & Seed SQL
1. In your Supabase project, open **SQL Editor → New Query**.
2. Copy and paste all of [`supabase/schema.sql`](schema.sql) and click **Run**.
3. Open another **New Query**, copy and paste all of [`supabase/seed.sql`](seed.sql), and click **Run** (this seeds all **15 categories, 82 food & coffee items, 12 tables, 5 reviews, and café settings** with **0 fake orders**).

## 3. Create Your Owner, Kitchen & Staff Logins
1. In Supabase Dashboard, go to **Authentication → Users → Add user → Create new user** (enable **Auto Confirm User**).
2. Create your 3 logins with whatever emails & passwords you want:
   - Owner email & password
   - Kitchen email & password
   - Staff email & password
3. Run this SQL in **SQL Editor** (replace the 3 emails with the ones you just created):

```sql
insert into public.staff_profiles (id, email, name, role)
select id, email, 'Café Owner', 'owner' from auth.users where email = 'YOUR_OWNER_EMAIL'
on conflict (id) do update set role = excluded.role;

insert into public.staff_profiles (id, email, name, role)
select id, email, 'Head Chef (Kitchen)', 'kitchen' from auth.users where email = 'YOUR_KITCHEN_EMAIL'
on conflict (id) do update set role = excluded.role;

insert into public.staff_profiles (id, email, name, role)
select id, email, 'Floor Staff', 'staff' from auth.users where email = 'YOUR_STAFF_EMAIL'
on conflict (id) do update set role = excluded.role;
```

## 4. Add Keys to Vercel & Redeploy
1. In Supabase Dashboard, go to **Project Settings → API** and copy:
   - **Project URL** (`https://xxxxx.supabase.co`)
   - **anon / public key**
2. In **Vercel Dashboard → Your Project → Settings → Environment Variables**, add:
   - `VITE_SUPABASE_URL` = your Project URL
   - `VITE_SUPABASE_ANON_KEY` = your anon public key
3. Click **Deployments → Redeploy** (latest commit).

That's it! When those two env vars are present:
- Orders, items, quantities, timestamps, bills, payment statuses, payment screenshots, and kitchen statuses persist permanently in Supabase Postgres.
- **Kitchen Display** & **Order Tracking** sync instantaneously across all devices via **Supabase Realtime**.
- **Owner Dashboard** is protected by **Supabase Auth + Row Level Security (RLS)** and hides all demo quick-fill buttons on `/login`.
