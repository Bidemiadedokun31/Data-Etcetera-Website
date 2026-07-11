# Stage 3 — Static Analysis & Quality Gates

## Why this stage matters
Enforces consistent code quality automatically instead of relying on manual review nitpicks
like spacing or unused variables — freeing up human review time for things that actually matter
(logic, architecture, naming).

## What "done" looks like
Running lint and type-check locally returns zero errors, and both are required to pass before a
PR can merge.

## Step-by-step

1. **Lint check:**
   ```bash
   npm run lint
   ```
2. **Type check** (add this script if it's not already in `package.json`):
   ```json
   "scripts": {
     "typecheck": "tsc --noEmit"
   }
   ```
   Run it:
   ```bash
   npm run typecheck
   ```
3. **Format check with Prettier:**
   ```bash
   npm install --save-dev prettier
   npx prettier --check .
   ```
4. Fix anything both report before moving on — don't let warnings accumulate.

## Recommended tools
**ESLint** (already included via Next.js) + **Prettier** (formatting) + **TypeScript strict
mode** (already enabled in this project). No new tooling needed — just make these mandatory
gates rather than optional checks you run occasionally.

## Alternatives (and why not)
None really compete here. ESLint + TypeScript is the de facto standard for JS/TS projects; the
only real "alternative" is skipping this step, which isn't recommended — it's the cheapest gate
in the entire pipeline.

## Next level up (when the team grows)
Add a pre-commit hook (Husky + lint-staged) so lint/format issues are caught before a commit is
even made, not just at PR time.

## Next
[Stage 4 — Continuous Integration Pipeline](stage-04-continuous-integration.md)
