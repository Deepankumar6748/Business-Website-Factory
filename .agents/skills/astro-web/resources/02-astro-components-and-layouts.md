---
purpose: How to structure layouts, metadata injection, and reusable components.
use_when:
  - Authoring new Astro layouts or base components
  - Injecting page-specific SEO/meta tags
related_rules:
  - 01-code-quality.md
  - 04-seo.md
---

# Astro Components and Layouts

## Anatomy of an Astro Component

Astro components contain two distinct blocks:

```astro
---
// 1. Component Script (Frontmatter)
// Executed ONLY on the server during build time.
// Import dependencies, define TypeScript props, fetch local data.
interface Props {
  title: string;
}
const { title } = Astro.props;
---

<!-- 2. Component Template (HTML) -->
<!-- Renders as pure HTML by default. -->
<h1>{title}</h1>
<slot />
```

## Layouts

Layouts are wrappers for page shells. Structure `BaseLayout.astro` to accept slots:

- `<slot />` (Default page content)
- `<slot name="head" />` (Page-specific SEO meta, JSON-LD injection)

## Rules

- No runtime client-side script tag blocks inside the Astro template unless necessary. If script tags are used, keep them minimal and use `is:inline` only when global variables are required.
- Maintain strict typing for component props (`interface Props`).
