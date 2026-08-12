---
purpose: Guidelines for domain configuration and DNS record checks.
use_when:
  - Redirecting domain configurations or editing DNS tables
related_rules:
  - 11-deployment-safety.md
  - 05-security.md
---

# DNS and Domain Safety

## Domain Safety Rules

- **No Domain Transfers**: Domain transfers must never be automated or managed by AI agents.
- **Preserve MX records**: When pointing DNS entries (CNAME, A) to CDN servers, check and verify that existing email routing records (MX, TXT SPF, DKIM, DMARC) are not modified or deleted.
- **Verify configuration**: Confirm record updates manually inside domain registries.
