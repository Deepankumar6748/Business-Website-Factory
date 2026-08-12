---
purpose: Sitemap XML, robots.txt, and index/noindex directives.
use_when:
  - Configuring build-time sitemap plugins
  - Writing robots.txt files
related_rules:
  - 04-seo.md
  - 11-deployment-safety.md
---

# Robots and Sitemap

## Sitemap XML Rules

- Include only canonical, status 200 OK indexable page URLs.
- Exclude redirect pages, duplicate URLs, staging/preview environments, and pages with `noindex` directives.
- Set up automated sitemap generation at build time (e.g. using a sitemap generation integration in Astro config).

## Robots.txt Setup

Ensure `robots.txt` points correctly to the XML sitemap:

```
User-agent: *
Allow: /

Sitemap: https://vijayconstructions.com/sitemap-index.xml
```

## Index and Noindex Directives

- Tag developmental pages, test directories, and private portals with:
  `<meta name="robots" content="noindex, nofollow" />`
- Do not let staging domains get indexed by search crawlers.
