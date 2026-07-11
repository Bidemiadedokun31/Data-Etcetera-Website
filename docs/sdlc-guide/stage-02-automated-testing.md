# Stage 2 — Automated Testing

## Why this stage matters
Automated tests catch regressions before a human does, and act as a required gate before
anything can deploy. This is the difference between "I think it works" and "I know it works."

## What "done" looks like
- A handful of unit tests covering real logic (not just trivial examples).
- One end-to-end (E2E) test that proves the whole app works from a user's point of view.
- `npm test` and the E2E suite both pass locally.

## Step-by-step

### 1. Unit / integration tests — Jest + React Testing Library
```bash
npm install --save-dev jest @testing-library/react @testing-library/jest-dom jest-environment-jsdom
```
Write a test for something real — e.g. the contact form's validation:
```ts
// src/components/ContactForm.test.tsx
import { render, screen, fireEvent } from "@testing-library/react";
import ContactForm from "./ContactForm";

test("shows an error when email is missing", () => {
  render(<ContactForm />);
  fireEvent.click(screen.getByText(/send message/i));
  expect(screen.getByRole("textbox", { name: /email/i })).toBeRequired();
});
```
Run it:
```bash
npx jest
```

### 2. End-to-end test — Playwright
```bash
npm init playwright@latest
```
Write one smoke test that walks the real user journey:
```ts
// tests/homepage.spec.ts
import { test, expect } from "@playwright/test";

test("homepage loads and nav works", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.getByRole("link", { name: "Contact" }).click();
  await expect(page).toHaveURL(/.*contact/);
});
```
Run it:
```bash
npx playwright test
```

## Recommended tools
- **Jest + React Testing Library** for unit/integration — ships with strong Next.js support,
  huge community, the current default for React projects.
- **Playwright** for E2E — modern, tests across Chromium/Firefox/WebKit, fast parallel runs,
  built-in trace viewer for debugging failures, actively maintained by Microsoft.

## Alternatives (and why not)
- **Vitest** instead of Jest — faster and more modern, but Next.js/Jest integration is more
  mature today. A reasonable swap later, not the safer default right now.
- **Cypress** instead of Playwright — mature and popular, but limited to one browser tab/origin
  at a time, slower parallelization, and full CI dashboard features are paid. Not the first
  choice for a new project today.

## Next level up (when the team grows)
Add visual regression testing (Playwright screenshots or Chromatic) and code coverage
thresholds enforced in CI.

## Next
[Stage 3 — Static Analysis & Quality Gates](stage-03-static-analysis-and-quality-gates.md)
