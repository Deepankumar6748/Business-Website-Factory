---
purpose: Image comparisons, tolerance settings, and snapshot update rules.
use_when:
  - Running visual testing audits
related_rules:
  - 09-testing.md
---

# Visual Regression

## Comparison Constraints

- **Dynamic Parts**: Mask out dynamic text items, map elements, or timestamps during visual comparison runs.
- **WebGL Scenes**: Do not run pixel-perfect screenshot comparisons on raw GPU canvas animations. Mock canvas states or verify using layout boundaries instead.
- **Tolerance settings**: Set default pixel comparison thresholds (`maxDiffPixels` or `threshold`) to allow minor subpixel changes.
- **Baseline update**: Never run baseline updates (`playwright test --update-snapshots`) to pass failing builds without checking the visual diff file.
