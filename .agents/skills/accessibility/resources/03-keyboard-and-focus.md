---
purpose: Focus state rules, logical focus indicators, and keyboard navigation.
use_when:
  - Styling interactive components (menus, tabs, forms)
  - Testing keyboard navigation manually
related_rules:
  - 02-accessibility.md
---

# Keyboard and Focus

## Logical Focus Flow

All interactive items must be navigable in logical order using the keyboard `Tab` key.

- **Focus Ring**: Never disable or hide focus outline styles (`outline: none` or `outline: 0`) without replacing them with highly visible custom focus styles.
- **Custom Focus Ring**: Use Tailwind v4 focus utilities to style focus outlines cleanly:
  `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`

## Focus Traps

- Components that slide over the page (e.g. mobile navigation overlay drawers, pop-up dialogs) must trap focus inside the container while active.
- Key listener: Enforce closing containers on `Escape` keypress events.
