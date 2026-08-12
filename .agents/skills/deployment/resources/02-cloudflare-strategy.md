---
purpose: Cloudflare Pages setup guidelines and Wrangler settings.
use_when:
  - Configuring Cloudflare hosting deployments
related_rules:
  - 11-deployment-safety.md
  - 05-security.md
---

# Cloudflare Strategy

## Research Basis

Phase 15 infrastructure decision:
- **Primary Deployment Platform**: Cloudflare Pages / Workers. It offers optimal edge caching, flat static file serving, and zero-maintenance scaling.

## Setup Rules

- **Cloudflare Pages**: Prefer Pages over standard Workers for flat static site builds.
- **Wrangler**: Use Wrangler CLI for automated CLI triggers.
- **Wrangler Configuration**: Store route adjustments or redirect headers inside `wrangler.jsonc`.
- **Node compatibility**: Keep node compatibility flags active in wrangler configurations.
