---
purpose: Image format selection, lazy-loading rules, and responsive image configurations.
use_when:
  - Coding image displays or media headers
  - Checking media asset sizes
related_rules:
  - 03-performance.md
  - 02-accessibility.md
---

# Media and Image Performance

## Core Media Rules

- **Format Selection**: Prefer AVIF for modern mobile/desktop browsers, with WebP as the fallback format. Avoid publishing uncompressed JPG/PNG formats.
- **Lazy Loading**: Set `loading="lazy"` on all below-fold images. Keep `decoding="async"` enabled.
- **Hero Image (LCP)**: Disable lazy-loading on the primary above-fold hero image. Set `loading="eager"` and `fetchpriority="high"` to trigger early load execution.
- **Inline SVGs**: Inline simple logo vectors and icons directly inside HTML markup to save network requests.
