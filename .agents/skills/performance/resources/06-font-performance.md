---
purpose: Optimization rules for web fonts, display swap, preloads, and system fallbacks.
use_when:
  - Changing typography layout files
  - Writing @font-face rules in CSS
related_rules:
  - 03-performance.md
---

# Font Performance

## Web Font Optimization

- **Limit Formats**: Use WOFF2 files only.
- **Font-Display**: Set `font-display: swap` in the `@font-face` declaration to prevent invisible text during load.
- **Subsetting**: Subset web fonts to include only the characters required by the site's target locales (e.g., Latin and Tamil subsets).
- **Preload**: Preload only the primary body font file. Avoid preloading multiple weights to prevent bandwidth congestion.

```html
<link rel="preload" href="/fonts/primary.woff2" as="font" type="font/woff2" crossorigin />
```
