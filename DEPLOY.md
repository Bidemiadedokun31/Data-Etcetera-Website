# Deployment Guide

Three stages, matching how you want to roll this out: build locally → team review → go live on
your domain.

## Stage 1 — Local (done)

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build sanity check
```

## Stage 2 — Push to GitHub + team review via Vercel previews

1. Create a new **private** GitHub repo (e.g. `data-etcetera-website`) in your org.
2. From this project folder:
   ```bash
   git remote add origin https://github.com/<your-org>/data-etcetera-website.git
   git branch -M main
   git push -u origin main
   ```
3. Go to [vercel.com](https://vercel.com) → sign in with GitHub → **New Project** → import the
   repo. Framework preset auto-detects Next.js — no config needed.
4. From now on:
   - Every push to a feature branch / pull request gets its own **preview URL** automatically —
     share that link with Adetoy and Olamide for review.
   - Once a PR is approved and merged to `main`, Vercel auto-deploys the production build.
   - This is free on Vercel's Hobby tier for a site like this.

## Stage 3 — Go live on your domain (secured via AWS Route 53)

You have two reasonable paths. Both keep costs low; pick based on how "AWS-native" you want
hosting to be.

### Option A — Fastest & cheapest: keep hosting on Vercel, point your domain at it

1. In the Vercel project → **Settings → Domains** → add your domain (e.g. `dataetcetera.com`).
2. Vercel will show the DNS records to add. In **AWS Route 53**, open your domain's hosted zone
   and add:
   - An `A` record (or `ALIAS`) for the root domain pointing to Vercel's IP, or
   - A `CNAME` record for `www` pointing to `cname.vercel-dns.com`.
   (Vercel's dashboard gives you the exact values for your domain.)
3. Vercel auto-provisions the SSL certificate. Propagation is usually minutes to a few hours.
4. Result: production stays on `main`, auto-deploys on merge, real domain attached, effectively
   $0 hosting cost at this traffic level.

### Option B — AWS-native: AWS Amplify Hosting

Better if you'd rather keep everything inside your AWS account.

1. AWS Console → **Amplify Hosting** → **New app → Host web app** → connect the same GitHub repo.
2. Amplify auto-detects Next.js and builds/deploys on push to `main` (it also supports
   branch/PR previews, so this can replace Vercel for Stage 2 too, if you'd rather consolidate).
3. In **Amplify → Domain management**, add your domain. Since it's already in Route 53 under the
   same AWS account, Amplify can create the required DNS records for you with one click.
4. Pay-as-you-go pricing — a low-traffic site like this typically runs a few dollars a month or
   less.

**Recommendation:** start with Option A for speed (you're already set up on Vercel from Stage 2),
and revisit Option B later if you want everything consolidated in AWS as the org scales.

## Scaling later

- Swap placeholder copy/bios in `src/lib/site-data.ts` — no template changes needed.
- Add a blog or resources section as new routes under `src/app/`.
- Add a CMS (Sanity, Contentful) later without a rewrite — content already lives in one file,
  making that migration straightforward.
- Wire up real email delivery for the contact form (see `src/app/api/contact/route.ts`).
