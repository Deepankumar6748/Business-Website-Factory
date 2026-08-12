---
purpose: Naming scales, fluid type guidelines, and font loading optimization.
use_when:
  - Setting up typography rules in CSS
  - Selecting and optimizing web fonts
related_rules:
  - 02-accessibility.md
  - 03-performance.md
---

# Typography System

## Font Loading Guidelines

- **Limit Web Fonts**: Use maximum 2 font families (e.g., 1 sans-serif display, 1 sans-serif body).
- **Format**: Always load using WOFF2 files.
- **Font-Display**: Set `font-display: swap` in the `@font-face` declaration to prevent invisible text during load.

## Font Scale

We enforce a fluid typography system using CSS custom properties to ensure text size scales smoothly across breakpoints:

```css
:root {
  --text-xs: clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem);
  --text-base: clamp(1rem, 0.95rem + 0.25vw, 1.125rem);
  --text-xl: clamp(1.25rem, 1.15rem + 0.5vw, 1.5rem);
  --text-2xl: clamp(1.5rem, 1.35rem + 0.75vw, 2rem);
  --text-3xl: clamp(1.875rem, 1.65rem + 1vw, 2.5rem);
}
```

## Line Heights and Measure

- Set body text line-height to minimum `1.5` or `1.6` for readability.
- Enforce the "measure" constraint (character count per line) of `50` to `75` characters for body text containers (`max-w-prose` in Tailwind).

## Related resources

- `01-design-token-architecture.md` — Tailwind v4 configuration
