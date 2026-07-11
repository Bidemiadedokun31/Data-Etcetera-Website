# Stage 12 — Compliance Basics

## Why this stage matters
Even a simple site touches compliance: accessibility, the personal data the contact form
collects, and — given government clients are part of this business — potential future audit
requirements.

## What "done" looks like
An accessibility scan comes back clean, there's a short privacy note near the contact form, and
logging is on for an audit trail.

## Step-by-step

1. **Accessibility check:**
   - Install the [axe DevTools](https://www.deque.com/axe/devtools/) browser extension.
   - Open the staging site, run a scan on each page.
   - Fix anything flagged (common ones: missing `alt` text, low color contrast, missing form
     labels).
2. **Data privacy note:** add a short line under the contact form, e.g. *"We only use this
   information to respond to your inquiry."* — simple, honest, sets expectations for what
   happens to submitted data.
3. **Audit logging:** confirm CloudWatch logging is enabled for the Amplify app (on by default) —
   this becomes the audit trail if a government client or auditor ever asks "who accessed what,
   when."

## Recommended tool
**axe DevTools** — free browser extension, the industry-standard quick check for WCAG
accessibility issues.

## Alternatives (and why not)
- **Full manual WCAG audit** — thorough, but slow, typically done by a specialized accessibility
  consultant. axe is the right first pass for now; a full audit is a good next-step item once
  the site has real traffic and stakes, not a 2-day-scope requirement.

## Next level up (before a government RFP or formal audit)
Commission a full WCAG 2.1 AA audit, and draft a real privacy policy page (not just a one-line
note) if the contact form starts collecting more than name/email/message.

## Next
[Stage 13 — Monitoring & Observability](stage-13-monitoring-and-observability.md)
