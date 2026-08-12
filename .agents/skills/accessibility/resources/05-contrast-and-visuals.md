---
purpose: Color contrast, text readability, and resizing.
use_when:
  - Designing visual styles, text scales, and background patterns
related_rules:
  - 02-accessibility.md
---

# Contrast and Visuals

## Text Contrast Requirements

Ensure all text color choices maintain high contrast ratios:
- **Body / Normal text**: 4.5:1 ratio minimum.
- **Large text (18pt / 24px+)**: 3:1 ratio minimum.

## Non-text contrast

Ensure interactive borders, form input boundaries, and icons maintain at least a 3:1 contrast ratio against the parent page background.

## Text Resizing

Pages must be readable and usable when text size is scaled up to 200% in browser zoom settings. Avoid fixing line container heights using absolute pixels. Use fluid rem units.
