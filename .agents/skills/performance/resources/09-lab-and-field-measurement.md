---
purpose: How to verify performance metrics using lab and field tools.
use_when:
  - Running audits on build outputs
  - Analyzing performance regression logs
related_rules:
  - 09-testing.md
  - 03-performance.md
---

# Lab and Field Measurement

## Lab Measurement (Synthetic)

Synthetic tests execute in isolated, controlled environments.

- **Tools**: Lighthouse, Chrome DevTools performance panel, WebPageTest.
- **Target**: Performance score ≥ 90.
- **Usage**: Test page routes locally before pushing PR changes.

## Field Measurement (Real User Monitoring)

Real User Monitoring captures speed data from actual visitors.

- **Tools**: Chrome User Experience Report (CrUX), Google Search Console Core Web Vitals dashboard.
- **Target**: Keep the 75th percentile of user views within CWV thresholds.
