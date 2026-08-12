---
purpose: Gitignore settings, variable prefixes, and vault patterns.
use_when:
  - Creating or configuring env environment variables
related_rules:
  - 05-security.md
  - 10-git-safety.md
---

# Secrets and Environment

## Git Exclusion Rules

- **Strict Exclusion**: All files ending in `.env` or `.env.local` or `.env.production` must be added to `.gitignore`. Never commit env configurations.
- **Prefix Isolation**: Astro uses environment prefixes to expose variables to the browser safely:
  - `PUBLIC_` prefix: Publicly visible in the browser build output. Do not prefix private keys with this.
  - No prefix: Kept secure on the server.

## Vaults

Configure deployment platforms (Cloudflare, Netlify) to inject environment secrets securely at runtime instead of saving configurations in the codebase.
