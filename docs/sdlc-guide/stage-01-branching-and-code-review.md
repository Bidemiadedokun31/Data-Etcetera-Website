# Stage 1 — Branching & Code Review Workflow

## Why this stage matters
Prevents broken code from reaching `main`, and creates an audit trail of who changed what and
why. This is table stakes at any company with more than one engineer touching the codebase.

## What "done" looks like
Nobody — including you — can push directly to `main`. Every change goes through a pull request
with at least one review before it merges.

## Step-by-step

1. **Adopt trunk-based development.** One long-lived branch (`main`), everything else is a
   short-lived feature branch:
   ```bash
   git checkout -b feature/contact-form-tests
   ```
2. **Turn on branch protection in GitHub:**
   - Go to the repo → **Settings → Branches → Add branch protection rule**.
   - Branch name pattern: `main`
   - Check: **Require a pull request before merging**
   - Check: **Require approvals** (set to 1)
   - Check: **Require status checks to pass before merging** (you'll wire actual checks in to
     this in Stage 4, once CI exists)
3. **Use a simple PR checklist** in the pull request description each time:
   - What changed and why
   - How you tested it
   - Screenshot if it's a visual change
4. **Merge strategy:** use "Squash and merge" so `main` has one clean commit per feature,
   instead of a messy commit history.

## Recommended tool
**GitHub branch protection rules** — native to where the repo already lives, free, zero extra
setup or third-party account.

## Alternatives (and why not)
- **Git Flow** (separate `develop` / `release` / `hotfix` branches) — more process ceremony,
  built for scheduled releases rather than continuous delivery. Not recommended here since the
  goal is to ship continuously to preview/staging URLs, not batch releases.

## Next level up (when the team grows)
Add required reviewers by code area (CODEOWNERS file), and require 2 approvals instead of 1 for
production-critical paths.

## Next
[Stage 2 — Automated Testing](stage-02-automated-testing.md)
