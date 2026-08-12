---
purpose: Guidelines for user search mapping, site routing hierarchies, and silos.
use_when:
  - Designing a site directory structure
  - Mapping keywords to specific page routes
related_rules:
  - 04-seo.md
  - 07-content-quality.md
---

# Search Intent and Information Architecture

## Structuring the Site Directory

Align the routing directory structure to user search patterns and search queries:

```
src/pages/
├── index.astro                  # Target: High-level brand query, primary service term
├── services/
│   ├── index.astro              # Target: "Our services", list page
│   └── [service-type].astro     # Target: Specific service keyword (e.g., "modular kitchen installation")
└── contact.astro                # Target: Local navigational query
```

## Keyword Mapping Constraints

- Every page must target a single primary search intent topic. Do not optimize one page for multiple unrelated services.
- Keep URL structures flat where possible (avoid deep nested subfolders like `/services/construction/residential/villa/coimbatore`).

## Related resources

- Project Discovery: `04-audience-and-intent.md` — discovery mapping
