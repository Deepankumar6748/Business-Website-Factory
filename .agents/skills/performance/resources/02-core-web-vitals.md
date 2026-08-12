---
purpose: Diagnostics for Largest Contentful Paint, Interaction to Next Paint, and Cumulative Layout Shift.
use_when:
  - Diagnosing field or lab Core Web Vitals issues
  - Resolving CLS layout shifting issues
related_rules:
  - 03-performance.md
---

# Core Web Vitals

## Diagnostic Reference

## Largest Contentful Paint (LCP)

- **Main cause**: Delayed image load, render-blocking scripts, slow server response times.
- **Fix**: Preload LCP hero image, set `fetchpriority="high"`, eliminate render-blocking CSS/JS.

## Interaction to Next Paint (INP)

- **Main cause**: Long tasks blocking the main thread during user interactions, heavy hydration payloads.
- **Fix**: Code-split interactive actions, keep hydration minimal, optimize event handler callback scopes.

## Cumulative Layout Shift (CLS)

- **Main cause**: Media elements (images, videos, ads) loading without explicit width/height dimensions, layout shifting fonts.
- **Fix**: Enforce dimension ratios on image tags, reserve space for dynamic blocks, set correct fallback fonts.
