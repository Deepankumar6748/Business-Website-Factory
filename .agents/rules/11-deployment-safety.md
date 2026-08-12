---
description: Deployment safety constraints. Apply when any deployment, infrastructure, or release activity is involved.
activation: model_decision
---

# Rule 11 — Deployment Safety

## Hard gates — require explicit human approval

These operations must never be performed autonomously:

- Production deployment to any live environment
- DNS record changes
- Domain transfers or delegation changes
- Modification of production secrets or environment variables
- Destructive infrastructure operations (delete, purge, reset)
- Changes to security headers on live environments
- Production rollbacks

## Release pipeline

The established factory release pipeline is:

```
feature → PR → automated gates → preview → AI evidence review → human review → main → production
```

Do not skip stages without explicit instruction.

## Pre-deployment validation

Before any deployment:

1. Validate locally: `npm run build`, `npm run check`, `npx biome check .`
2. Preview environment must pass before production deployment.
3. Production release must pass all required quality gates established for the project.

## Infrastructure constraints

- Use the smallest platform surface necessary for the requirement.
- Cloudflare Pages/Workers is the established default deployment platform (Phase 15 decision).
- Do not add Cloudflare adapter or Wrangler configuration unless the current project stage requires it.
- Do not add Netlify adapter unless deploying to Netlify.
- Provider-neutral application code is the goal. Adapters are deployment concerns only.

## Observability

- Production failures must be observable.
- A rollback strategy must exist before deploying to production.
- Do not deploy to production without having a defined path to revert.

## Client infrastructure

- Clients must own their domains and critical business accounts.
- Agency/developer access must be delegated, not owner-level.
- DNS changes must protect existing MX/SPF/DKIM/DMARC records.

## Scope

This Rule covers deployment safety constraints.  
Detailed deployment pipeline methodology belongs in the Deployment Skill (Phase 16.2B+).
