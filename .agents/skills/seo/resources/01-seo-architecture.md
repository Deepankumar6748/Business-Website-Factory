---
purpose: Foundational principles for design and integration of technical SEO in page code.
use_when:
  - Building basic page routing and structural layouts
  - Ensuring page markup is search engine crawlable
related_rules:
  - 04-seo.md
  - 00-project-contract.md
---

# SEO Architecture

## Semantic Core

Technical SEO is not an afterthought or audit list — it is built directly into the site's layout.

1. **Semantic HTML5 structures**: Standard layout tags (`<header>`, `<main>`, `<section>`, `<footer>`, `<article>`).
2. **Proper heading levels**: Ensure a single `<h1>` tag exists per page representing the core page topic, with structured `<h2>` and `<h3>` tags indicating layout hierarchies.
3. **Internal links (`<a>`)**: Links must be crawlable. Use real URLs in the `href` attribute. Avoid javascript-based navigation listeners.

## Related resources

- `02-search-intent-and-information-architecture.md` — content structure mapping
- `09-technical-seo-audit.md` — validation checks
