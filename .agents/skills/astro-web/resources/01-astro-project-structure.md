---
purpose: Guidelines for routing, dynamic pages, and directory organization in Astro.
use_when:
  - Adding new page routes
  - Structuring directories within src/pages/
related_rules:
  - 00-project-contract.md
  - 01-code-quality.md
---

# Astro Project Structure

## Directory Hierarchy in Astro

Astro structures files around pages, components, and assets:

```
src/
├── assets/              # Local assets, images, optimization sources
├── components/          # Astro / framework UI components
├── layouts/             # Page shells (e.g., BaseLayout.astro)
└── pages/               # File-based routing entry points
```

## Routing

- **Static Routes**: Every `.astro` file inside `src/pages/` automatically maps to a URL route at build time.
- **Dynamic Routes**: Use `[param].astro` syntax to generate multiple static pages from a single template.
  - Required frontmatter method: `export async function getStaticPaths()`.

## Best Practices

- Keep `src/pages/` clean. Only place route handlers (pages) here. Do not store components or helper assets within `src/pages/` directory unless they directly map to a route index.
- Follow file naming conventions (`PascalCase` for components, `kebab-case` or lowercase index naming for routes).
