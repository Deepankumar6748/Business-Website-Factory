---
purpose: Strategy for maintaining portability across Netlify, Vercel, and custom hosts.
use_when:
  - Deciding whether to adopt platform-specific Astro adapters
related_rules:
  - 11-deployment-safety.md
---

# Provider Portability

## Portability Requirements

- Keep code neutral of deployment provider APIs.
- Avoid platform-specific environment variables or custom middleware code inside the `src/` directory.
- **Platform Adapters**: Platform-specific adapters (e.g. `@astrojs/cloudflare`, `@astrojs/netlify`) must be loaded conditionally in `astro.config.ts` based on build-time environment targets.
- Ensure static builds (`npm run build`) generate flat HTML outputs that run on any static host.
