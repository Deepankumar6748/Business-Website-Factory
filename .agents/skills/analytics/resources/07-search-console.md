---
purpose: Site ownership validation and search index checks.
use_when:
  - Connecting Google Search Console properties
related_rules:
  - 04-seo.md
---

# Search Console

## Connection Guidelines

- **DNS Validation**: Prefer Domain-level TXT record verification over HTML tag insertion. It is more stable and robust.
- **Sitemap Submission**: Submit sitemap URLs (`sitemap-index.xml`) within the GSC portal.
- **Monitoring Rules**: Audit GSC reports monthly to check for crawl errors, mobile usability warnings, or indexing failures.
