# Enterprise SDLC Learning Path — Index
### From POC to AWS Production, using the Data Etcetera website as the hands-on project

15 stages, one file each. Work through them in order — each file is self-contained: why the
stage matters, what "done" looks like, the exact steps to do it on this project, the recommended
tool with reasoning, and the alternatives with why they weren't picked.

**Reality check:** real enterprise teams spend weeks to months maturing full compliance, load
testing, and infrastructure-as-code practice. This path gives you real, working exposure to
every stage and a genuinely deployed result in two days — not full depth at every stage. The
"next level up" note at the end of each file is your post-launch backlog.

## Day 1 — Build Quality In (~6-7 hours)
Goal by end of day: every push to `main` is linted, type-checked, tested, and security-scanned
automatically before anything can ship.

| Stage | File | Time |
|---|---|---|
| 0 | [stage-00-poc-recap.md](stage-00-poc-recap.md) | 10 min (recap) |
| 1 | [stage-01-branching-and-code-review.md](stage-01-branching-and-code-review.md) | ~45 min |
| 2 | [stage-02-automated-testing.md](stage-02-automated-testing.md) | ~2-3 hrs |
| 3 | [stage-03-static-analysis-and-quality-gates.md](stage-03-static-analysis-and-quality-gates.md) | ~1 hr |
| 4 | [stage-04-continuous-integration.md](stage-04-continuous-integration.md) | ~1-2 hrs |
| 5 | [stage-05-dependency-and-secret-scanning.md](stage-05-dependency-and-secret-scanning.md) | ~30-45 min |

## Day 2 — Ship It Safely, on AWS (~7-8 hours)
Goal by end of day: the site is live on your AWS domain, with QA, security, and monitoring in
place.

| Stage | File | Time |
|---|---|---|
| 6 | [stage-06-environment-strategy.md](stage-06-environment-strategy.md) | ~30 min |
| 7 | [stage-07-aws-deployment-target.md](stage-07-aws-deployment-target.md) | ~1-2 hrs |
| 8 | [stage-08-infrastructure-as-code.md](stage-08-infrastructure-as-code.md) | ~30-45 min |
| 9 | [stage-09-qa-and-uat.md](stage-09-qa-and-uat.md) | ~1-2 hrs |
| 10 | [stage-10-performance-and-scalability.md](stage-10-performance-and-scalability.md) | ~30-45 min |
| 11 | [stage-11-security-hardening.md](stage-11-security-hardening.md) | ~45 min-1 hr |
| 12 | [stage-12-compliance-basics.md](stage-12-compliance-basics.md) | ~30-45 min |
| 13 | [stage-13-monitoring-and-observability.md](stage-13-monitoring-and-observability.md) | ~30-45 min |
| 14 | [stage-14-go-live.md](stage-14-go-live.md) | ~30 min |

## What's simplified here vs. a mature enterprise setup
- Single AWS account instead of account-per-environment.
- Amplify-managed hosting instead of hand-authored IaC (CDK/Terraform).
- Manual QA checklist instead of a dedicated QA tool/team.
- Baseline security/compliance checks instead of a full audit or pen test.

None of these are wrong choices for a project this size — they're the right-sized version of
each practice. Each file tells you exactly what the "grown-up" version looks like once the
project or team scales enough to need it.
