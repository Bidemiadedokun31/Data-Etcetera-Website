# Stage 10 — Performance & Scalability Check

## Why this stage matters
An enterprise gate to confirm the app is fast and can handle real traffic before go-live — not
just "it works," but "it works well."

## What "done" looks like
A Lighthouse report against the staging URL with no major red flags, and a documented decision
on whether load testing is needed before this launch.

## Step-by-step

1. Open the staging URL in Chrome.
2. Open DevTools → **Lighthouse** tab → run an audit (Performance, Accessibility, Best
   Practices, SEO, all checked) → **Analyze page load**.
3. Fix anything scoring in the red before moving on — common quick wins: image sizes, missing
   `alt` text, unused JavaScript.
4. Decide on load testing: for a marketing/consulting site's typical traffic profile, a full
   load test is **not required to launch**. Revisit before a major marketing push or a
   government RFP-driven traffic spike.
5. If/when you do need it, a basic k6 script looks like this:
   ```js
   import http from "k6/http";
   import { sleep } from "k6";

   export const options = { vus: 20, duration: "30s" };

   export default function () {
     http.get("https://your-staging-url.amplifyapp.com");
     sleep(1);
   }
   ```
   Run with: `k6 run load-test.js`

## Recommended tools
**Lighthouse** (built into Chrome DevTools, free) — checks performance, accessibility, SEO, and
best practices in one pass, and is the standard first check for any web project.
**k6** (for load testing, when needed) — modern, scriptable in JavaScript, free and open source,
integrates well with CI.

## Alternatives (and why not)
- **JMeter** — older, GUI-heavy, Java-based, steeper setup than k6 for a team already working in
  JS/TS.
- **Artillery** — also solid and simpler than k6 for very basic scenarios, but k6 has become the
  broader industry favorite for teams already in a JS ecosystem, with better CI integration.

## Next level up (when traffic grows)
Set up a k6 test as a scheduled CI job that runs against staging weekly, so performance
regressions are caught automatically instead of discovered after a traffic spike.

## Next
[Stage 11 — Security Hardening for Production](stage-11-security-hardening.md)
