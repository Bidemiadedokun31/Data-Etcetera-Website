# Data Etcetera Limited — Website

Marketing site for Data Etcetera Limited (IT consultancy + IT training). Built with
Next.js 14 (App Router), TypeScript, and Tailwind CSS.

## Pages

- `/` — Home
- `/services` — IT consultancy services (Cloud & Cybersecurity, AI/Agentic AI, Software Dev, Data Engineering, DevOps, MLOps, Storage Engineering, System Administration)
- `/training` — IT training programs
- `/industries` — Private sector, government (state/county/local), individuals
- `/about` — Company + leadership (directors)
- `/contact` — Contact form (posts to `/api/contact`)

## Content that still needs to be filled in (search for `TODO`)

- `src/lib/site-data.ts` — real contact email/phone/address, director bios, mission/approach copy
- `src/app/layout.tsx` — live domain for `metadataBase`
- `src/app/api/contact/route.ts` — wire up a real email provider (see comments in file)

## Local development

```bash
npm install
npm run dev
```

Visit http://localhost:3000

## Testing

```bash
npm run lint        # ESLint
npm run typecheck    # TypeScript
npm test             # Jest + React Testing Library
```

## Production build (sanity check before deploying)

```bash
npm run build
npm run start
```

## Deployment

See `DEPLOY.md` for the full local → GitHub → staging (Vercel) → production (AWS + your domain)
workflow, and `VERCEL_QUICKSTART.md` for a fast path to a shareable preview link.

## Learning path

`docs/sdlc-guide/00-INDEX.md` has a full 15-stage guide taking this project from proof of
concept through to AWS production — branching strategy, automated testing, CI, security
scanning, QA, performance, compliance, monitoring, and go-live, with tool recommendations and
reasoning for each stage.
