# SarkariBima — Next.js website

Private insurance-broker website for Uttar Pradesh. Built with **Next.js + TypeScript + plain CSS**, database on **Neon (Postgres)**, hosted on **Vercel**.

- Homepage, 5 product pages (car, bike, health, life, travel)
- Per-city SEO pages at `/insurance/<city>` (auto-generated from `lib/cities.ts`)
- `/admin` panel: upload logo, edit page banners, manage blog posts, view & export leads
- Callback forms save leads to your Neon database

**Why Neon:** always-free Postgres, no "2 projects" limit. Login and image upload are added on top (both free):
- **Admin login** = a password you set (`ADMIN_PASSWORD`).
- **Image uploads** = Vercel Blob (free). Or just paste image URLs in the admin — no extra setup.

---

## What you need (free accounts)
1. **Node.js** 18+ — https://nodejs.org
2. **GitHub** — https://github.com
3. **Neon** — https://neon.tech
4. **Vercel** — https://vercel.com

---

## Step 1 — Run it on your computer
```bash
npm install
cp .env.local.example .env.local   # then edit .env.local (Step 2)
npm run dev
```
Open http://localhost:3000 .

## Step 2 — Database (Neon)
1. Create a free project at neon.tech.
2. Open **SQL Editor**, paste everything from `db/schema.sql`, click **Run**.
3. Open **Connect** → copy the **Pooled connection** string.
4. In `.env.local` set:
   - `DATABASE_URL` = that Neon connection string
   - `ADMIN_PASSWORD` = any strong password (this is your `/admin` login)
   - `BLOB_READ_WRITE_TOKEN` = leave blank for now (see Step 4 for image uploads)
5. Restart `npm run dev`. The callback form now saves leads, and `/admin` works (login with your `ADMIN_PASSWORD`).

## Step 3 — Put the code on GitHub
```bash
git init
git add .
git commit -m "SarkariBima website"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```
(`.gitignore` already excludes `node_modules` and `.env.local`.)

## Step 4 — Deploy on Vercel
1. vercel.com → **Add New → Project** → import your GitHub repo.
2. Framework: **Next.js** (auto). Under **Environment Variables**, add:
   - `DATABASE_URL` (same as local)
   - `ADMIN_PASSWORD` (same as local)
3. Click **Deploy**.
4. **(Image uploads)** In the project: **Storage → Create → Blob**. This adds `BLOB_READ_WRITE_TOKEN` automatically. Then **Redeploy**.
5. Live site: `https://your-site.vercel.app` · Admin: `https://your-site.vercel.app/admin`

## Step 5 — Your own domain (optional)
Vercel → Project → **Settings → Domains** → add your domain and follow the DNS steps.

---

## Editing content
- **Cities:** `lib/cities.ts` (pages regenerate automatically).
- **Product text:** `lib/products.ts`.
- **Logo / banners / blogs / leads:** the `/admin` panel.
- **Colours & styling:** `app/globals.css` (top `:root`).

## Important
SarkariBima is a **private insurance broker** — not a government body. Keep the footer disclaimer and add your **IRDAI registration number and office address** (`components/Footer.tsx`).
