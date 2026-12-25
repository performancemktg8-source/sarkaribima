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

---

## Admin panel guide (`/admin`)

Sign in with `ADMIN_PASSWORD`. Everything below goes live as soon as you press **Save changes**.

| Tab | What you can do |
|---|---|
| **Logo & banners** | Logo, plus headline / subtext / image for the Home, Car, Bike, Health, Life and Travel banners |
| **Images & video** | Homepage video (YouTube link), video cover, insurer logos, every small tile image (products, Why-us, How-it-works) and every product page's tiles, offer banner and guide covers |
| **Blog** | Write posts (title, address, category, summary, cover image, full article, Google description, draft/published). Each post gets its own page `/blog/post-name`; `/blog` lists all |
| **Pages** | Create any page (`/p/page-name`). “Add starter pages” drafts About, Contact, Claim Help, Privacy Policy, Terms and Disclaimer (have legal pages reviewed by a professional) |
| **Settings** | IRDAI number, phone, WhatsApp, email, address — used in header, footer, call/WhatsApp buttons and `{{phone}} {{email}} {{address}} {{irdai}}` placeholders in pages |
| **Leads** | Form submissions, click-to-call, CSV export |

Image uploads need `BLOB_READ_WRITE_TOKEN` (Vercel Blob). Big photos are resized in the browser automatically (server limit is 4.5 MB). Without Blob you can still paste image links.

SEO: `/sitemap.xml` and `/robots.txt` are generated automatically (blog posts and pages are included). Optionally set `NEXT_PUBLIC_SITE_URL` (e.g. `https://www.yourdomain.com`) once you add a custom domain.

Formatting inside blog/page text: `## Heading`, `### Sub-heading`, `- bullet`, `1. numbered`, `**bold**`, `[text](link)`, `![alt](image-link)`, blank line between paragraphs.

## Updating an existing GitHub repo
Upload the new files over the old ones (GitHub → Add file → Upload files). New files in this version: `app/blog/`, `app/p/`, `app/sitemap.ts`, `app/robots.ts`, `components/Tile.tsx`, `components/Rich.tsx`, `components/VideoEmbed.tsx`, `lib/slots.ts`, `lib/starter.ts`, `lib/site.ts`. Nothing needs deleting. Vercel redeploys automatically. No database change is needed.
