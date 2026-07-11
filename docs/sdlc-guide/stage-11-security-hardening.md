# Stage 11 — Security Hardening for Production

## Why this stage matters
A baseline security checklist before anything goes live publicly — this is the difference
between "it works" and "it's safe to put in front of real users and government clients."

## What "done" looks like
HTTPS is enforced, security headers are in place, no secrets leak into the client bundle, and a
baseline scan comes back clean.

## Step-by-step

1. **HTTPS:** already automatic — Amplify provisions SSL via AWS Certificate Manager (ACM) for
   every domain it hosts. Nothing to configure.
2. **Add security headers** in `next.config.mjs`:
   ```js
   const nextConfig = {
     async headers() {
       return [
         {
           source: "/:path*",
           headers: [
             { key: "X-Frame-Options", value: "DENY" },
             { key: "X-Content-Type-Options", value: "nosniff" },
             { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
             { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
           ],
         },
       ];
     },
   };
   ```
3. **Audit for leaked secrets in the client bundle:** any environment variable prefixed
   `NEXT_PUBLIC_` is shipped to the browser. Confirm nothing sensitive (API keys, internal URLs)
   uses that prefix.
4. **Run a baseline scan:**
   ```bash
   docker run -t owasp/zap2docker-stable zap-baseline.py -t https://your-staging-url.amplifyapp.com
   ```
   Review the report for anything flagged high/critical.

## Recommended tool
**OWASP ZAP** — free baseline security scan you can point at the staging URL, industry-standard
starting point for web app security testing.

## Growth item (not required to launch)
**AWS WAF** in front of Amplify — bot and DDoS protection, worth adding once the site is
public-facing and getting real traffic. Attach it via Amplify's console under
**App settings → Security**.

## Next
[Stage 12 — Compliance Basics](stage-12-compliance-basics.md)
