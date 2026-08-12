---
purpose: Configuration details for HSTS, X-Frame-Options, and secure cookies.
use_when:
  - Setting up host routing rules or header configurations
related_rules:
  - 05-security.md
  - 11-deployment-safety.md
---

# Security Headers

## Header Specifications

Configure target hosting environments to append these headers on all production HTTP responses:

- **Strict-Transport-Security (HSTS)**: Forces HTTPS connections.
  `max-age=63072000; includeSubDomains; preload`
- **X-Frame-Options**: Prevents clickjacking attacks by blocking frame renders:
  `DENY` or `SAMEORIGIN`
- **X-Content-Type-Options**: Prevents browser MIME-type sniffing:
  `nosniff`
- **Referrer-Policy**: Sets tracking data exposure levels:
  `strict-origin-when-cross-origin`

## Related resources

- `06-csp.md` — content policy configurations
