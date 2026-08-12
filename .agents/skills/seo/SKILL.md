# SEO Skill

## Purpose

Engineer technical, semantic, local, and multilingual SEO from architecture through production validation. This Skill treats SEO as a first-class engineering subsystem — not a final checklist.

## Use When

- Planning site structure, information architecture, or URL strategy
- Implementing page metadata, canonical URLs, or robots directives
- Building the sitemap, `robots.txt`, or Open Graph tags
- Implementing JSON-LD structured data for any schema type
- Configuring local SEO, business entity data, or Google Business Profile alignment
- Implementing multilingual SEO with `hreflang` and language-specific URLs
- Auditing for technical SEO failures, accidental noindex, or orphaned pages
- Evaluating search intent and keyword strategy for content architecture

## Responsibilities

- Search intent research and keyword mapping
- Information architecture aligned to user intent
- URL strategy: stable, deterministic, crawlable, canonical
- Page metadata: title, description, canonical, robots, Open Graph, locale, alternates
- `robots.txt`: correct and intentional
- XML sitemap: correct, complete, submitted
- JSON-LD structured data: Organization, LocalBusiness, WebSite, WebPage, BreadcrumbList, Service, Person, ImageObject, Article/BlogPosting where real content supports it
- Local SEO entity model: canonical business data (name, address, phone, hours, geo, service area, social)
- `hreflang` implementation for multilingual sites
- Internal linking strategy: no important orphaned pages
- Crawlability: status codes, redirect chains, canonical consistency
- Search Console integration considerations

## Core Principles

- SEO is architectural. It is implemented from the start, not added at the end.
- Structured data must represent real, visible, truthful page content.
- Business facts must be verified — fabrication is a hard failure.
- Graphics do not replace semantic HTML content for SEO purposes.
- Never claim ranking guarantees — technical SEO enables eligibility.

**Hard failures (Rule 04 — canonical source):**
- Accidental `noindex` on indexable pages
- Missing or empty `<title>`
- Incorrect or missing canonical
- Broken `robots.txt` or sitemap
- Invalid critical JSON-LD
- Incorrect `hreflang` relationships
- Important orphaned pages
- Fabricated business facts in schema or content

## Inputs

- Verified discovery brief (business entity data from Project Discovery Skill)
- Information architecture and URL plan
- Content model and page inventory
- Target locale and language requirements
- Astro site configuration and routing

## Outputs

- SEO architecture document and URL strategy
- Metadata implementation (per page or via layout)
- JSON-LD structured data components
- Local business entity data model
- `robots.txt` and sitemap configuration
- Multilingual implementation plan with `hreflang` mapping
- SEO audit findings categorised as hard failure / warning / pass

## Validation

- Automated: sitemap validity, canonical consistency, noindex audit, JSON-LD validation
- Semantic: metadata accuracy, schema truthfulness, internal link coverage
- Lighthouse SEO = 100 target
- No hard-failure conditions present

## Resources

- [01-seo-architecture.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/seo/resources/01-seo-architecture.md) — Semantic HTML headings and markup rules.
- [02-search-intent-and-information-architecture.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/seo/resources/02-search-intent-and-information-architecture.md) — Structuring URLs by query targets.
- [03-metadata-and-canonical.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/seo/resources/03-metadata-and-canonical.md) — Title, description, and canonical constraints.
- [04-robots-and-sitemap.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/seo/resources/04-robots-and-sitemap.md) — Robots.txt content and dynamic sitemaps.
- [05-structured-data.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/seo/resources/05-structured-data.md) — JSON-LD local business schema structure.
- [06-local-seo.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/seo/resources/06-local-seo.md) — NAP consistency and location targets.
- [07-multilingual-and-hreflang.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/seo/resources/07-multilingual-and-hreflang.md) — Alternate link tags and language routing directories.
- [08-internal-linking.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/seo/resources/08-internal-linking.md) — Silo links structure and descriptive anchors.
- [09-technical-seo-audit.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/seo/resources/09-technical-seo-audit.md) — Technical indexing checks.
- [10-seo-failure-checklist.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/seo/resources/10-seo-failure-checklist.md) — Mandatory SEO checks list.


## Boundaries

- Does not conduct original business fact research (consumes Project Discovery output)
- Does not own overall content writing (Content Quality Rule governs accuracy)
- Does not own graphics implementation (confirms graphics components have accessible HTML alternatives)
- Does not own analytics (separate Analytics Skill)
