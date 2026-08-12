# Deployment Skill

## Purpose

Deploy websites safely through the factory's provider-neutral release architecture — from build configuration through CI/CD pipeline, preview environments, production release, and rollback readiness.

## Use When

- Configuring Cloudflare Pages/Workers or Netlify for a project
- Setting up GitHub Actions CI/CD pipelines
- Configuring Wrangler (`wrangler.jsonc`) for Cloudflare Workers deployment
- Managing preview deployments and PR environments
- Preparing a production release candidate
- Managing environment variables and secrets in deployment platforms
- Reviewing or configuring DNS settings
- Planning or executing a rollback

## Responsibilities

- Provider adapters: `@astrojs/cloudflare` or `@astrojs/netlify` (added only when deployment is active)
- Wrangler configuration: `wrangler.jsonc` for Cloudflare Workers deployment
- GitHub Actions: CI workflow for build + typecheck + Biome + Playwright + Lighthouse CI
- Build output: static vs. SSR, output directory, environment alignment
- Preview environments: PR preview deployment, staging URL management
- Production release gates: all quality gates must pass before production deployment
- Environment variables: secrets in platform vault, never in source
- DNS configuration: safe DNS changes that preserve MX/SPF/DKIM/DMARC
- Client domain ownership: clients own domains, agency access is delegated
- Deployment observability: monitoring, error tracking, rollback readiness

## Core Principles

- The application must remain provider-neutral. Adapters are deployment concerns only.
- Production deployment requires explicit human approval — always.
- DNS changes, domain transfers, and destructive operations require explicit human approval.
- Preview before production. Every release candidate has a preview environment review.
- Rollback strategy must exist before production deployment.

**Established defaults (Phase 15 research decision):**
- Primary: Cloudflare Pages/Workers Static Assets
- Secondary: Netlify (first-class Astro support, deploy previews)

**Release pipeline:**
```
feature → PR → automated gates → preview → AI evidence review → human review → main → production
```

## Inputs

- Validated build output (`npm run build`)
- Passed quality gates (typecheck, Biome, Playwright, Lighthouse CI)
- Deployment platform credentials (in environment, not source)
- Domain and DNS configuration information
- Client hosting account access

## Outputs

- Deployment configuration (Wrangler/Netlify config)
- GitHub Actions workflow files
- Preview environment URLs
- Production release confirmation with evidence
- DNS change plan (for human review before execution)

## Validation

- Build passes cleanly before deployment
- Preview environment smoke-tested
- All required quality gates documented as passed
- DNS changes reviewed and verified (MX/SPF/DKIM/DMARC preserved)
- Rollback path confirmed

## Resources

- [01-deployment-architecture.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/deployment/resources/01-deployment-architecture.md) — Pipeline stages overview.
- [02-cloudflare-strategy.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/deployment/resources/02-cloudflare-strategy.md) — Wrangler configuration rules.
- [03-provider-portability.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/deployment/resources/03-provider-portability.md) — Conditional loading of Astro adapters.
- [04-github-ci-release-flow.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/deployment/resources/04-github-ci-release-flow.md) — GitHub Actions CI workflows.
- [05-preview-and-production.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/deployment/resources/05-preview-and-production.md) — Environment split settings.
- [06-environment-configuration.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/deployment/resources/06-environment-configuration.md) — Platform secrets injection.
- [07-dns-and-domain-safety.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/deployment/resources/07-dns-and-domain-safety.md) — E-mail record protections.
- [08-rollback-and-recovery.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/deployment/resources/08-rollback-and-recovery.md) — Instant recovery steps.
- [09-release-verification.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/deployment/resources/09-release-verification.md) — Post-deploy audits.
- [10-deployment-checklist.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/deployment/resources/10-deployment-checklist.md) — Deploy verification checklist.


## Boundaries

- Does not autonomously perform production mutations without explicit human approval
- Does not own application implementation (Astro, UI, graphics are separate Skills)
- Does not own CI test authoring (Browser QA Skill owns Playwright; Performance Skill owns Lighthouse CI configuration)
- Consumes validated, tested build output from other Skills
