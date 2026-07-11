# Stage 13 — Monitoring & Observability

## Why this stage matters
The enterprise standard is knowing something broke before a user has to tell you. Without this,
"is production okay?" is a guess instead of an answer.

## What "done" looks like
Logs are visible in CloudWatch, and real-time error tracking is wired into the app itself, with
your email/Slack getting notified when something breaks.

## Step-by-step

1. **CloudWatch (logs, automatic):**
   - AWS Console → **CloudWatch → Log groups** → find the Amplify app's log group.
   - Confirm build and runtime logs are appearing after a deploy.
2. **Sentry (error tracking):**
   ```bash
   npx @sentry/wizard@latest -i nextjs
   ```
   - Follow the prompts (creates a free Sentry account if needed, wires up the SDK).
   - Trigger a test error locally to confirm it shows up in the Sentry dashboard.
   - Set up an email or Slack alert in Sentry for new issues.
3. Confirm both are working by intentionally triggering a small error on staging and watching
   it show up in both CloudWatch and Sentry.

## Recommended tools
**CloudWatch** (native to AWS/Amplify, free tier, logs plus basic metrics — the natural
baseline since the app is already on AWS) + **Sentry** (real-time error tracking with actual
stack traces from the Next.js code, free tier available).

## Alternatives (and why not)
- **Datadog** or **New Relic** — more powerful, unified observability platforms that combine
  logs, metrics, traces, and alerting in one place. Paid and more setup than this project's
  scale needs right now. Worth revisiting once there are multiple services to monitor together,
  not just one site.

## Next level up (when the project grows)
Add uptime monitoring (e.g. a simple external ping check) so you know if the site goes down
entirely, not just when it throws errors while running.

## Next
[Stage 14 — Go-Live](stage-14-go-live.md)
