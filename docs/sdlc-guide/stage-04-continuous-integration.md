# Stage 4 — Continuous Integration (CI) Pipeline

## Why this stage matters
Automatically runs lint, tests, and build on every push — "shift left," catching issues before
they're merged instead of after they're deployed. This is what turns Stages 2-3 from "things you
remember to run" into "things that always happen."

## What "done" looks like
Every pull request shows automatic green/red checks for lint, typecheck, tests, and build —
before a human even opens the PR to review it.

## Step-by-step

1. Create `.github/workflows/ci.yml` in the repo:
   ```yaml
   name: CI

   on:
     pull_request:
       branches: [main, staging, develop]
     push:
       branches: [main, staging, develop]

   jobs:
     build-and-test:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 20
             cache: "npm"
         - run: npm ci
         - run: npm run lint
         - run: npm run typecheck
         - run: npx jest
         - run: npx playwright install --with-deps && npx playwright test
         - run: npm run build
   ```
2. Push it, open a test PR, and confirm the checks appear and run.
3. Go back to the branch protection rule from Stage 1 and check **"build-and-test"** under
   "Require status checks to pass before merging" — now a red CI run actually blocks the merge.

## Recommended tool
**GitHub Actions** — native to GitHub (where the repo already lives), free minutes for a
project this size, huge marketplace of pre-built actions, no extra account to manage.

## Alternatives (and why not)
- **CircleCI** — solid and widely used, but a third-party account/integration to set up and
  maintain. Not needed when GitHub Actions covers this natively.
- **Jenkins** — powerful and fully customizable, but self-hosted and requires real operational
  overhead (a server to run and maintain). Heavy for a project this size.

## Next level up (when the team grows)
Split CI into parallel jobs (lint/test/build run concurrently instead of sequentially) to speed
up feedback, and add CI caching for `node_modules` and Playwright browsers.

## Next
[Stage 5 — Dependency & Secret Security Scanning](stage-05-dependency-and-secret-scanning.md)
