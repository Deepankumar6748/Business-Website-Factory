---
purpose: Guidelines for OKLCH, semantic color tokens, and light/dark theme support.
use_when:
  - Choosing color values in styling sheets
  - Supporting light and dark color schemes
related_rules:
  - 02-accessibility.md
  - 00-project-contract.md
---

# Color and Semantic Tokens

## Selecting Color Models

- **Primary Color Model**: OKLCH. It is perceptually uniform and makes calculating light/dark variants predictable.
- **Form**: `oklch(L C H)` where L = Lightness (0% to 100%), C = Chroma (color purity), H = Hue (0 to 360).

## Color Semantic Mapping

Define standard theme structures to support accessibility and contrast requirements:

```css
:root {
  --color-bg-primary: oklch(98% 0.01 200);
  --color-text-primary: oklch(15% 0.02 200);
  --color-text-muted: oklch(45% 0.02 200);
  
  --color-accent: oklch(60% 0.18 250);
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-bg-primary: oklch(12% 0.02 200);
    --color-text-primary: oklch(95% 0.01 200);
    --color-text-muted: oklch(70% 0.01 200);
  }
}
```

## Accessibility Contrast Requirements

Verify that contrast ratios conform to WCAG 2.2 AA standards:
- **Normal text**: 4.5:1 minimum ratio.
- **Large text (18pt+)**: 3:1 minimum ratio.
- **Interactive UI components**: 3:1 minimum ratio.
