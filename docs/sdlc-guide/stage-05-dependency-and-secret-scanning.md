# Stage 5 — Dependency & Secret Security Scanning

## Why this stage matters
Most real-world breaches come from known-vulnerable dependencies or leaked secrets (API keys,
passwords committed by accident) — not novel zero-day exploits. This is the highest-leverage,
lowest-effort security step you can take.

## What "done" looks like
Vulnerable dependencies auto-generate a PR to fix them, and any accidental secret committed to
the repo is caught in CI before it ever reaches `main`.

## Step-by-step

### 1. Turn on Dependabot
- Repo → **Settings → Code security and analysis**
- Enable **Dependabot alerts** and **Dependabot security updates**
- It will now automatically open PRs when a dependency has a known vulnerability.

### 2. Add Gitleaks to CI
Add this job to `.github/workflows/ci.yml` from Stage 4:
```yaml
  secret-scan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: gitleaks/gitleaks-action@v2
```
This scans every commit in the PR for things that look like API keys, tokens, or passwords.

### 3. Run a manual dependency audit right now
```bash
npm audit
```
Fix anything flagged as "high" or "critical" before moving on.

## Recommended tools
**Dependabot** (native to GitHub, free, auto-opens PRs for vulnerable dependencies) +
**Gitleaks** run in CI (open source, catches committed secrets regardless of repo visibility or
GitHub plan).

## Alternatives (and why not)
- **Snyk** — deeper scanning plus license compliance checks, but paid tiers for private repos at
  meaningful scale. Overkill to start.
- **GitHub's built-in secret scanning** — good, but full protection is gated behind GitHub
  Advanced Security for private repos. Gitleaks works regardless of repo visibility or plan.

## Next level up (when the team grows)
Add SAST (static application security testing) via GitHub CodeQL, and rotate any secret that was
ever committed, even if since removed — git history still has it.

## Next
[Stage 6 — Environment Strategy](stage-06-environment-strategy.md) *(Day 2 starts here)*
