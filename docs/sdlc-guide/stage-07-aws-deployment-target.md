# Stage 7 — Choosing the AWS Deployment Target

## Why this stage matters
This is the biggest architectural decision in the whole path: how does the app actually run in
AWS? Pick wrong and you spend Day 2 fighting infrastructure instead of shipping.

## What "done" looks like
The GitHub repo is connected to AWS, and each of the three branches (`develop`, `staging`,
`main`) auto-deploys to its own live AWS URL on every push.

## Step-by-step

1. In the AWS Console, go to **AWS Amplify → Host a web app**.
2. Connect your GitHub account and select the `data-etcetera-website` repo.
3. Amplify auto-detects Next.js — accept the default build settings (no changes needed for this
   project).
4. Add all three branches (`develop`, `staging`, `main`) under **App settings → Branches** — each
   gets its own auto-generated URL, e.g. `develop.d1234abcd.amplifyapp.com`.
5. Push a small change to `develop` and confirm it auto-deploys and the URL updates.

## Recommended tool
**AWS Amplify Hosting** — Next.js-native, including server API routes like `/api/contact`
(this matters: some alternatives below can't run that route at all). Builds and deploys straight
from GitHub per branch, free SSL, CDN included, minimal configuration. This matches the "simple
enterprise standard" goal and gets a real production deployment live fast.

## Alternatives (and why not)
- **ECS/Fargate + Application Load Balancer** — full control over containers, the right choice
  once the app grows into multiple services. Recommended for later, not for a 2-day learning
  scope — significantly more moving parts to configure and reason about (VPC, load balancer,
  container registry, task definitions).
- **EC2 with manual server management** — an older pattern, more ongoing operational burden
  (patching, scaling, uptime all manual). Not recommended for a project like this.
- **S3 + CloudFront (static export only)** — cheapest option, but it can't run the working
  `/api/contact` server route since static export drops all server-side code. Not recommended
  since the app already depends on a real API route.

## Next level up (when the project grows)
Move to ECS/Fargate once you need custom container behavior, background jobs, or multiple
services talking to each other — Amplify is built for exactly this kind of app (a Next.js site),
not for arbitrary backend architectures.

## Next
[Stage 8 — Infrastructure as Code Awareness](stage-08-infrastructure-as-code.md)
