# Stage 0 — Proof of Concept (recap)

## Why this stage matters
Before investing in a full pipeline or cloud infrastructure, validate the direction cheaply.
This is the standard "fail fast" gate — if the concept is wrong, you want to find out before
CI/CD, testing infrastructure, and AWS resources are involved.

## What "done" looks like
- App runs locally.
- Code is in GitHub.
- A shareable preview URL exists that anyone can click to see the real thing.

## Where we already are
- Next.js app built and running locally (`npm run dev`).
- Code pushed to GitHub.
- Deployed to a Vercel preview URL — anyone with the link can view it, no login required.

## Nothing to do here
This stage is complete. It's listed so the full picture is visible: every later stage builds on
having a working, shareable POC first.

## Next
[Stage 1 — Branching & Code Review Workflow](stage-01-branching-and-code-review.md)
