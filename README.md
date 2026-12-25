# SarkariBima — Next.js website

Private insurance-broker website for Uttar Pradesh. Built with **Next.js + TypeScript + plain CSS**, data and admin on **Supabase**, hosted on **Vercel**.

- Homepage, 5 product pages (car, bike, health, life, travel)
- Per-city SEO pages at `/insurance/<city>` (auto-generated from `lib/cities.ts`)
- `/admin` panel: upload logo, edit page banners, manage blog posts, view & export leads
- Callback forms save leads to Supabase

---

## What you need (free accounts)
1. **Node.js** 18+ installed — https://nodejs.org
2. A **GitHub** account — https://github.com
3. A **Supabase** account — https://supabase.com
4. A **Vercel** account — https://vercel.com

---

## Step 1 — Run it on your computer
```bash
npm install
cp .env.local.example .env.local   # then edit .env.local (see Step 2)
npm run dev
```
Open http://localhost:3000 . (Before Step 2 the site works, but forms/admin won't save yet.)

## Step 2 — Set up Supabase (database + admin + images)
1. Create a new project at supabase.com.
2. Open **SQL Editor → New query**, paste everything from `supabase/schema.sql`, click **Run**.
3. Open **Authentication → Users → Add user**: enter your email + a password. This is your `/admin` login.
4. Open **Project Settings → API** and copy:
   - **Project URL** → put in `.env.local` as `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public key** → put in `.env.local` as `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Restart `npm run dev`. Now the callback form saves leads, and `/admin` works.

## Step 3 — Put the code on GitHub
```bash
git init
git add .
git commit -m "SarkariBima website"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```
(Or use GitHub Desktop / the "upload files" button — the `.gitignore` already excludes `node_modules` and `.env.local`.)

## Step 4 — Deploy on Vercel
1. Go to vercel.com → **Add New → Project** → import your GitHub repo.
2. Framework preset: **Next.js** (auto-detected). Click **Deploy**.
3. After the first deploy, go to **Project → Settings → Environment Variables** and add the SAME two keys from `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. **Redeploy** (Deployments → ⋯ → Redeploy) so the keys take effect.
5. Your site is live. Admin is at `https://your-site.vercel.app/admin`.

## Step 5 — Your own domain (optional)
Vercel → Project → **Settings → Domains** → add your domain and follow the DNS steps.

---

## Editing content
- **Cities:** add/remove in `lib/cities.ts` — pages regenerate automatically.
- **Product text:** `lib/products.ts`.
- **Logo / banners / blogs / leads:** the `/admin` panel (after Supabase setup).
- **Colours & styling:** `app/globals.css` (top `:root` has the brand colours).

## Important
SarkariBima is a **private insurance broker** — not a government body. Keep the footer disclaimer, and add your **IRDAI registration number and office address** (footer in `components/Footer.tsx`).
