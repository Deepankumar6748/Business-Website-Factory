---
purpose: Hydration audits, LCP preloads, image metrics, and bundle audits.
use_when:
  - Running performance audits on new layouts
related_rules:
  - 03-performance.md
---

# Performance Review

## Bundle and Speed Auditing

- **Bundle footprint**: Check that new scripts do not exceed the initial JS budget (≤ 150 KB compressed).
- **LCP Optimization**: Ensure above-fold images contain `fetchpriority="high"` and disable lazy-loading.
- **Hydration scope**: Audit components to ensure static elements are not hydrated.
- **Font display**: Check that font styling blocks utilize `font-display: swap` rules.
- **Graphics budget**: Confirm that 3D assets conform to sizes targets (≤ 2 MB individual).
