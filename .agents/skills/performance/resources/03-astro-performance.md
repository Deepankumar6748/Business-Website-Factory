---
purpose: Static page performance techniques, preloading, preconnecting, and Astro compilation metrics.
use_when:
  - Modifying astro.config.ts settings
  - Optimizing page loads within Astro layouts
related_rules:
  - 03-performance.md
  - 00-project-contract.md
---

# Astro Performance

## Static Site Optimization

Astro compiles to flat, lightweight HTML. Optimize loading speeds insidelayouts:

1. **Preconnect**: Add preconnect links for critical third-party API hosts (e.g. Map endpoints, Web Font servers).
2. **Prefetch**: Enforce link prefetching rules (`data-astro-prefetch` or Astro prefetch configuration) to speed up navigation.
3. **Minimize Scripts**: Inline small visual utility scripts to prevent extra HTTP roundtrips.

## Astro configuration

Configure CSS build splitting within `astro.config.ts` (via Vite configurations) to ensure pages load only the styles they require.
- Ensure `@tailwindcss/vite` plugin handles build optimization.
