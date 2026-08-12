---
purpose: Execution steps for auditing technical crawl blocks and verification gates.
use_when:
  - Performing pre-release SEO validation checks
  - Troubleshooting search visibility bugs
related_rules:
  - 09-testing.md
  - 04-seo.md
---

# Technical SEO Audit

## Audit Protocol

Before deploying or finalizing an update, run a technical SEO check:

1. **Verify Noindex Status**: Check that live routes do not contain `<meta name="robots" content="noindex" />`.
2. **Metadata Presence**: Ensure every page layout has `<title>` and `<meta name="description" />`.
3. **Structured Data Validation**: Run page source through schema checking tools. Check for parsing errors.
4. **Link Health**: Scan for broken internal links (404 status codes) or redirect chains (multiple 301/302 jumps).
5. **Astro Sitemap**: Check that `sitemap-index.xml` compiles successfully during build.
