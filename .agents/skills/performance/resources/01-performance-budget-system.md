---
purpose: Target specifications for Core Web Vitals, asset limits, and JS budgets.
use_when:
  - Establishing performance constraints for a route
  - Checking build logs for bundle size increases
related_rules:
  - 03-performance.md
---

# Performance Budget System

## Research Basis

Phase 15 performance targets for the factory:

| Metric | Target Limit (75th Percentile) |
|---|---|
| LCP (Largest Contentful Paint) | ≤ 2.0s (Internal target) |
| INP (Interaction to Next Paint) | ≤ 150ms (Internal target) |
| CLS (Cumulative Layout Shift) | ≤ 0.05 (Internal target) |
| Initial JS Bundle size | ≤ 150 KB compressed |
| Above-the-fold Graphics payload | ≤ 3 MB total |
| Individual 3D asset size | ≤ 2 MB compressed |
| Total page 3D payload | > 5 MB requires review |

## Budget Enforcement

- Check JS output sizes during build runs.
- Flag any bundle changes that exceed size limits.
- Optimize images using automated conversions (see `05-media-and-image-performance.md`).
