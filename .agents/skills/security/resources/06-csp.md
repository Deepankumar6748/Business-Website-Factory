---
purpose: CSP directives, source lists, and configuration guidelines.
use_when:
  - Setting up Content Security Policy rules
related_rules:
  - 05-security.md
  - 03-performance.md
---

# CSP

## Content Security Policy Setup

Use CSP to restrict the origins from which resources can be loaded:

1. **Default Source**: Default to self (`default-src 'self'`).
2. **Scripts & styles**: Explicitly allow only trusted domains (e.g. analytics, map API origins).
3. **Inlines**: Avoid `'unsafe-inline'` for script elements. Prefer nonce-based validation or hash checks.
4. **Implementation**: Begin policy configurations in **Report-Only** mode to check for loading issues before enforcing blocks.
