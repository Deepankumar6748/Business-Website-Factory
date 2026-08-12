---
purpose: Breakpoints, container queries, and mobile-first responsive guidelines.
use_when:
  - Styling components for variable viewport sizes
  - Writing media queries in CSS
related_rules:
  - 02-accessibility.md
---

# Responsive System

## Breakpoints

We use standard screen-width breakpoints within the Tailwind configuration:

| Breakpoint | Viewport Min | Target Devices |
|---|---|---|
| `sm` | 640px | Large phones |
| `md` | 768px | Tablets (portrait) |
| `lg` | 1024px | Tablets (landscape), small laptops |
| `xl` | 1280px | Laptops, desktop monitors |
| `2xl` | 1536px | Large widescreen displays |

## Mobile-First Development

Always write CSS and Tailwind styles mobile-first. Default classes must target the smallest screen size, with larger screen styles introduced using screen qualifiers:

```html
<!-- Mobile: 1 column, Tablet+: 2 columns, Desktop+: 3 columns -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  ...
</div>
```

## Container Queries

- When a component should adapt its layout based on the parent width rather than viewport width (e.g., sidebar widgets, cards inside grid cells), use CSS Container Queries (`@container` in CSS, `@container` class modifiers in Tailwind v4).
