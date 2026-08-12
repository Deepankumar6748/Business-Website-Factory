---
purpose: Spacing scales, layout rhythm, and grid design constraints.
use_when:
  - Establishing margins, paddings, and flex/grid gaps
  - Structuring page layout margins
related_rules:
  - 01-code-quality.md
---

# Spacing Layout and Grid

## Spacing Scale

Use a strict 4px/8px incremental grid scale to ensure proportional layout spacing throughout the code:

| Unit (Rem) | Equiv (Px) | CSS Variable | Usage |
|---|---|---|---|
| 0.25rem | 4px | `--spacing-1` | Micro padding, tags |
| 0.5rem | 8px | `--spacing-2` | Small margins, label spacing |
| 1.0rem | 16px | `--spacing-4` | Button padding, small gaps |
| 1.5rem | 24px | `--spacing-6` | Standard container padding |
| 2.0rem | 32px | `--spacing-8` | Section-level spacing |
| 4.0rem | 64px | `--spacing-16` | Major layout margins |

## Grid Layouts

- Prefer native CSS Grid for layout sections (e.g., 3-column features card list).
- Enforce layout alignment: use a consistent container width limit (`max-w-7xl` or equivalent) across page templates.
