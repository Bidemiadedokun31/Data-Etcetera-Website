# Stage 6 — Environment Strategy

## Why this stage matters
Never test in production. The enterprise standard is Dev → Staging/QA → Production, each
isolated from the others, so a bad change is caught long before real users see it.

## What "done" looks like
Three branches exist, each mapped to its own environment and its own URL:
- `develop` → Dev
- `staging` → Staging / QA / UAT
- `main` → Production

## Step-by-step

1. Create the branches if they don't exist yet:
   ```bash
   git checkout -b develop
   git push -u origin develop
   git checkout -b staging
   git push -u origin staging
   ```
2. Update the branch protection rule from Stage 1 so `staging` and `main` both require a PR and
   passing CI checks (`develop` can be a little looser since it's the active work branch).
3. Standard flow going forward:
   `feature branch → develop → staging → main`
   Each arrow is a pull request. Nothing skips a step.

## Simplification note
True enterprise setups often use a separate AWS *account* per environment (via AWS
Organizations) for hard isolation — no shared resources, no risk of a dev mistake touching prod
data. That's the natural "next level up" once the team and workload justify the extra overhead.
For this project, one AWS account with three separate environments (set up in Stage 7) is the
right-sized starting point.

## Recommended tool
Plain Git branches + GitHub branch protection — no new tooling needed, builds directly on
Stage 1.

## Alternatives (and why not)
- **Separate AWS accounts per environment** — the "correct" enterprise-grade answer, but adds
  account management overhead (billing, IAM, cross-account access) that isn't justified at this
  project's current size. Revisit once there's a dedicated platform/DevOps role on the team.

## Next
[Stage 7 — Choosing the AWS Deployment Target](stage-07-aws-deployment-target.md)
