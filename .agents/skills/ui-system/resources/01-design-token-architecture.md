---
purpose: Structure and naming convention for CSS custom properties and semantic tokens.
use_when:
  - Establishing design tokens for a project
  - Setting up base themes in global.css
related_rules:
  - 00-project-contract.md
  - 03-performance.md
---

# Design Token Architecture

## Design Token Structure

Design tokens are key/value pairs that represent visual choices in a structured way.
We implement tokens using **CSS Custom Properties** (Variables) within Tailwind v4:

```css
@theme {
  /* Brand colors */
  --color-primary: oklch(0.5 0.2 260);
  --color-primary-hover: oklch(0.4 0.2 260);
  --color-accent: oklch(0.8 0.1 90);

  /* Spacing system */
  --spacing-container-padding: var(--spacing-6);

  /* Border radius */
  --radius-button: var(--radius-md);
}
```

## Naming Guidelines

- **Primitive values**: Direct mapping to colors, fonts, spacing values (e.g., `--color-slate-100`, `--spacing-4`).
- **Semantic tokens**: Intended purpose/role (e.g., `--color-surface-bg`, `--color-text-body`, `--spacing-section-gap`).
- **Always build with Semantic Tokens**: Do not hardcode raw values directly in HTML class attributes. Use `--theme-based` color utilities in Tailwind class strings instead.
