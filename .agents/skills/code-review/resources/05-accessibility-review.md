---
purpose: Semantic HTML checks, keyboard walkthrough audits, and contrast evaluations.
use_when:
  - Reviewing accessibility features
related_rules:
  - 02-accessibility.md
---

# Accessibility Review

## WCAG Compliance Verification

- **Heading order**: Verify that headings follow chronological order (e.g. no `<h3>` tag directly following `<h1>` without an intermediate `<h2>`).
- **Control elements**: Check that actions use native `<button>` or `<a>` elements instead of generic tags.
- **Labels**: Verify that all form inputs are linked to explicit `<label>` tags.
- **Axe Results**: Audit axe automated checks to ensure zero violations.
- **Focus outline**: Perform a manual keyboard walkthrough to check focus indicators.
