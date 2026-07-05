# Morry Store — Developer Setup Guide

This guide explains how to obtain every environment variable required to run Morry Store locally and deploy it to Vercel.

---

## Required Services

| Service | Purpose | Free Tier? |
|---|---|---|
| [Clerk](https://clerk.com) | Admin authentication | ✅ Yes |
| [Supabase](https://supabase.com) | Database & file storage | ✅ Yes |
| [Twilio](https://twilio.com) | SMS order notifications | ⚠️ Trial credits |

---

## 1. Clerk — Authentication

Clerk protects the `/admin` dashboard so only the store owner can log in.

### Steps

1. Go to [https://dashboard.clerk.com](https://dashboard.clerk.com) and sign in / create an account.
2. Click **"Create Application"**.
3. Give it a name (e.g., `Morry Store`) and enable **Email** as a sign-in method.
4. After creation, go to **API Keys** in the left sidebar.
5. Copy the **Publishable Key** (starts with `pk_test_...` or `pk_live_...`).

```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
```

> **Admin Access**: Only you (the store owner) should be able to sign in. After your app is live, you can restrict sign-ups by going to **User & Authentication → Restrictions** and enabling "Block sign-ups" so no one else can create an account.

---

## 2. Supabase — Database & Storage

Supabase stores all product data, orders, and product images.

### Steps

1. Go to [https://supabase.com](https://supabase.com) and sign in / create an account.
2. Click **"New Project"**. Choose a name (e.g., `morry-store`) and a strong database password. Save that password somewhere safe.
3. Wait for the project to be created (takes ~1 minute).
4. Go to **Project Settings** (gear icon) → **API**.
5. Copy two values:

```env
VITE_SUPABASE_URL=https://xxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGci...
```

### Applying the Database Schema

After creating the project:

1. In your Supabase project, go to **SQL Editor**.
2. Click **"New Query"**.
3. Copy the contents of `supabase/schema.sql` and paste it in, then click **Run**.
4. Repeat for `supabase/seed.sql` to add sample products.

### Setting Up Storage (Automated via SQL)

You can automatically create the storage bucket and configure its access policies using SQL:

1. In your Supabase project, go to **SQL Editor**.
2. Click **"New Query"**.
3. Copy the contents of `supabase/storage_setup.sql` and paste it in, then click **Run**.
   *(Note: This is also included automatically at the end of `schema.sql` if you are setting up a fresh database).*

> **Why is this required?** By default, Supabase Storage requires both a bucket and Row Level Security (RLS) policies on `storage.objects`. Running `storage_setup.sql` ensures that image uploading, viewing, and deletion work without "bucket not found" or RLS permission errors.

---

## 3. Twilio — SMS Notifications

Twilio sends an SMS to the customer after they place an order.

> **Note**: Twilio has a free trial that gives you $15 in credits (~1,000 SMS). For production, you'll need to add a payment method.

### Steps

1. Go to [https://console.twilio.com](https://console.twilio.com) and sign up.
2. Complete the verification steps (verify your phone number).
3. On the **Console Dashboard**, you'll see your credentials:

```env
VITE_TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
VITE_TWILIO_AUTH_TOKEN=your_auth_token_here
```

4. To get a Twilio phone number, go to **Phone Numbers → Manage → Buy a Number**.
   - Search for an Egyptian number or any available number.
   - Click **Buy** (free on trial).

```env
VITE_TWILIO_PHONE_NUMBER=+1XXXXXXXXXX
```

> **⚠️ Important**: The Auth Token is sensitive. Never commit `.env.local` to git. The `.gitignore` file already excludes it.

---

## 4. Store Config — Vodafone Cash

This is the Vodafone Cash number where customers will send payment.

```env
VITE_STORE_VODAFONE_CASH_NUMBER=010XXXXXXXX
```

Replace `010XXXXXXXX` with the store's actual Vodafone Cash phone number.

---

## Local Development

Once all values are filled in `.env.local`, run:

```bash
npm install
npm run dev
```

The app will be available at [http://localhost:5173](http://localhost:5173).

---

## Vercel Deployment

When deploying to Vercel, you must add all environment variables in your Vercel project settings:

1. Go to your Vercel project dashboard → **Settings → Environment Variables**.
2. Add each key and value from your `.env.local` file (make sure to select all environments: Production, Preview, Development).
3. Make sure to use `VITE_` prefixed keys so Vite embeds them during `npm run build`.
4. **SPA Routing**: The `vercel.json` file in the root directory automatically configures rewrite rules (`/(.*)` → `/index.html`), ensuring page refreshes and deep links work without 404 errors.

---

## Security Checklist

- [ ] `.env.local` is in `.gitignore` (already configured)
- [ ] Clerk sign-ups are restricted to prevent unauthorized admin accounts
- [ ] Supabase RLS is enabled (applied via `schema.sql`)
- [ ] Twilio Auth Token is kept secret — never exposed in frontend code
