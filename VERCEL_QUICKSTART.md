# Quickstart: Get a Shareable Preview Link on Vercel

Fastest way for a colleague to view the site from anywhere, no local setup needed on their end.
Takes about 10 minutes.

## 1. Push the code to GitHub

```bash
cd data-etcetera-website
git remote add origin https://github.com/<your-org>/data-etcetera-website.git
git branch -M main
git push -u origin main
```

(If you don't have a GitHub repo yet: go to github.com → New repository → create it empty,
without a README, then use the URL it gives you above.)

## 2. Import into Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with your GitHub account.
2. Click **Add New → Project**.
3. Select the `data-etcetera-website` repo.
4. Leave all settings as-is — Vercel auto-detects Next.js. Click **Deploy**.
5. In ~1-2 minutes you'll get a live URL like `data-etcetera-website.vercel.app`.

## 3. Share it

Send that URL to your colleagues directly — it works on any device, anywhere, no login
required to view it.

## 4. Keep it updated

Every time you `git push` to `main`, Vercel automatically redeploys and the same URL updates.
Pushing to any other branch (or opening a pull request) gives you a separate, unique preview URL
for that branch, so you can share work-in-progress without touching the live link.

## Later: attach your real domain

Once you're ready to go live, see `DEPLOY.md` for connecting the AWS Route 53 domain you already
own to this same Vercel project.
