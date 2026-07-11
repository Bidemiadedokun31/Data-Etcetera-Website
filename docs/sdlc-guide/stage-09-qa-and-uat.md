# Stage 9 — QA & User Acceptance Testing (UAT)

## Why this stage matters
Automated tests (Stage 2) catch known cases; a human QA pass catches the unknown ones — real
usability issues, visual glitches, things that "look wrong" but don't technically fail a test.

## What "done" looks like
The `staging` URL has been walked through end-to-end by a human, using a written checklist, and
every item passes.

## Step-by-step

1. Deploy your latest `staging` branch changes (should already be live via Amplify from
   Stage 7).
2. Run this checklist against the staging URL:
   - [ ] Every page loads with no console errors (Home, Services, Training, Industries, About,
         Contact)
   - [ ] Contact form submits successfully and shows the confirmation state
   - [ ] Contact form shows validation errors for missing required fields
   - [ ] Site looks correct on mobile width (use browser dev tools device toolbar)
   - [ ] Spot-check in two browsers (e.g. Chrome and Safari)
   - [ ] No broken links (click through every nav item and footer link)
   - [ ] All director cards display correctly, including the new 4th entry
3. Log any failures as GitHub issues, fix them on a feature branch, and re-run the checklist
   after merging to `staging`.
4. Once everything passes, `staging` is approved for promotion to `main` (Stage 14).

## Recommended approach
A simple manual checklist — appropriate and sufficient for a site this size. No new tooling
required.

## Alternatives (and why not)
- **TestRail** (test case management) — genuinely useful once you have dozens of test cases and
  multiple people running them; overkill for a project this size right now.
- **BrowserStack** (cross-device/browser testing at scale) — valuable once you need to verify
  against real device/OS combinations beyond what's on hand; worth adopting once the app or
  team grows.

## Next level up (when the team grows)
Move the checklist into a shared tool (even a simple GitHub issue template) so QA sign-off is
tracked per release, not just done informally.

## Next
[Stage 10 — Performance & Scalability Check](stage-10-performance-and-scalability.md)
