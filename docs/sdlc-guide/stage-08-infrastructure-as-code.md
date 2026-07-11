# Stage 8 — Infrastructure as Code (IaC) Awareness

## Why this stage matters
The enterprise standard is "no manual console clicking" — infrastructure should be defined in
code, versioned in Git, and reviewable through a pull request, just like application code. This
stage is about knowing the path forward, even if we don't fully walk it in two days.

## What "done" looks like (for this 2-day scope)
You understand what IaC is, why it matters, and have a clear next step queued up — Amplify's
console/CLI is enough to get live today.

## Step-by-step (right-sized for now)

1. No infrastructure code to write today — Amplify's hosted console (used in Stage 7) is the
   pragmatic choice to get to production inside the 2-day window.
2. Do this instead: write down (in this repo, e.g. a `NOTES.md`) the exact manual steps you took
   in Amplify's console. This is your "spec" for the IaC version later — you're not skipping the
   discipline, just deferring the code-form of it.
3. When you're ready to invest in this properly, the concrete next step is:
   ```bash
   npm install -g aws-cdk
   cdk init app --language typescript
   ```
   and translate your Amplify app settings into a CDK stack.

## Recommended tool (for when you do this)
**AWS CDK** — lets you define infrastructure in TypeScript, the same language as the app, and
pairs naturally with Amplify's Gen 2 config-as-code approach. Lower context-switching cost for a
team already living in this codebase.

## Alternatives (and why not)
- **Terraform** — the most widely used IaC tool industry-wide, and cloud-agnostic (works the
  same way across AWS, Azure, GCP). A strong choice, especially if the team already works across
  multiple clouds. Its HCL syntax is one more language to learn versus CDK's TypeScript, which
  is why CDK is the faster path for this specific, AWS-only, TypeScript-native project.

## Next level up (immediately after go-live)
Treat this as priority #1 on the post-launch backlog: convert the manual Amplify setup into a
CDK stack, so environment setup becomes reproducible and reviewable instead of tribal knowledge.

## Next
[Stage 9 — QA and User Acceptance Testing](stage-09-qa-and-uat.md)
