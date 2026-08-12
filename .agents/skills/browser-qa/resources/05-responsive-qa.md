---
purpose: Responsive scaling tests, overflow check guidelines, and touch target validations.
use_when:
  - Testing layouts across mobile and tablet viewports
related_rules:
  - 09-testing.md
  - 02-accessibility.md
---

# Responsive QA

## Mobile Rendering Checks

When testing on mobile screen widths, audit for these visual bugs:

1. **Horizontal Scroll**: Check that no elements cause horizontal scrolling (`overflow-x`).
2. **Touch Targets**: Buttons and links must have a minimum interactive touch target area of `48px x 48px` to prevent misclicks.
3. **Text Scaling**: Text labels must not clip or overlap when rendered on smaller viewports.
4. **Header Toggle**: Verify the hamburger menu expands and contracts correctly.
