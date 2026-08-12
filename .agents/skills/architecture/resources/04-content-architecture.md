---
purpose: Guidelines for content management, localized files, and static schemas.
use_when:
  - Designing how client text and content is stored and retrieved
  - Setting up Astro Content Layer
related_rules:
  - 07-content-quality.md
  - 04-seo.md
---

# Content Architecture

## Content Storage Selection

Based on client requirements, choose the simplest content architecture:

1. **Local Markdown/MDX (Static-first)**: Default option. Ideal for standard landing pages, localized blogs, and service pages. Fully version-controlled.
2. **Astro Content Collections**: Enforces strict TypeScript schema definitions for local content. Prevents build-time content bugs.
3. **Headless CMS / API**: Only if client requires frequent updates via a visual editor. Consumed at build time via Astro Content Layer (keep output static).

## Schema Validation

Always define schema models for content:
- **Services**: title, description, icon identifier, display order.
- **Team**: name, role, verified photo URL, display order.
- **Testimonials**: quote, author, company (with verified review link).

## Related resources

- `01-architecture-decision-framework.md` — stack selection
- Astro Web Skill: `04-content-and-data.md` — implementation
