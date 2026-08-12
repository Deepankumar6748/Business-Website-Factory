---
purpose: Pre-commit checklists for preventing critical search index blocks.
use_when:
  - Running final validation sweeps before production release
related_rules:
  - 04-seo.md
  - 11-deployment-safety.md
---

# SEO Failure Checklist

## Critical Check Items

If any of these items are checked `FAIL`, the site cannot be deployed to production:

- [ ] **Accidental Noindex**: Live pages are set to index.
- [ ] **Incorrect Canonical**: Canonical links match the page URL exactly and point to the HTTPS domain.
- [ ] **Missing Meta**: All indexable pages have unique titles and meta descriptions.
- [ ] **Invalid Structured Data**: Organization / LocalBusiness schemas pass JSON validation tests.
- [ ] **Fabricated Facts**: No testimonials, awards, or address details have been invented.
- [ ] **Hreflang Bidirectional**: Alternate language links exist and point to valid, reciprocal pages.
- [ ] **Broken Redirects**: No internal links point to 404 pages.
