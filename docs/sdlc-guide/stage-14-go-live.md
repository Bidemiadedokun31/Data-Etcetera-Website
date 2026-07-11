# Stage 14 — Go-Live

## Why this stage matters
The final production cutover — where everything from the previous 14 stages actually pays off:
a tested, secure, monitored app going live on the domain you already secured.

## What "done" looks like
The site is live at your real domain, the production build is green, and you've verified it
works end-to-end on the actual live URL.

## Step-by-step

1. Confirm every item in the [Stage 9 QA checklist](stage-09-qa-and-uat.md) passes on `staging`.
2. Open a pull request from `staging` → `main` and merge it (this triggers the production
   Amplify build).
3. Watch the build in the Amplify console — confirm it goes green.
4. **Attach your domain:**
   - Amplify Console → your app → **Domain management** → **Add domain**.
   - Enter the domain you secured via Route 53.
   - Amplify shows the DNS records to add — since the domain is already in Route 53 under the
     same AWS account, Amplify can create these records for you automatically with one click.
   - Wait for DNS propagation and SSL provisioning (usually minutes, sometimes a couple hours).
5. **Final smoke test on the live domain:** repeat the core checks from Stage 9 (pages load,
   contact form submits, mobile looks right) — this time on the real domain, not the Amplify
   preview URL.
6. Announce it — the site is live.

## Rollback plan
Amplify keeps every prior deployment. If something breaks after go-live: Amplify Console → your
app → **main branch** → find the last known-good build → **Redeploy this version**. This is
your safety net — a broken deploy is minutes from being undone, not a crisis.

## Recommended tool
**Amplify's built-in domain management + rollback** — no extra tooling needed; it's part of the
platform chosen in Stage 7.

## You're done — what's next
Go back through each stage's "Next level up" note as your post-launch backlog: infrastructure as
code (Stage 8), account-per-environment (Stage 6), fuller compliance audit (Stage 12), and
load testing before any major traffic event (Stage 10) are the highest-value next steps.
