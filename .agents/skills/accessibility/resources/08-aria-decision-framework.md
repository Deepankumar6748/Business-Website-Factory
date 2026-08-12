---
purpose: Rationale and criteria for when to include ARIA attributes.
use_when:
  - Designing custom dynamic controls (accordion, tab panel)
related_rules:
  - 02-accessibility.md
  - 01-code-quality.md
---

# ARIA Decision Framework

## ARIA Usage Strategy

"No ARIA is better than bad ARIA."
First, try to use native semantic HTML elements. Only use ARIA roles and properties when native HTML cannot express the dynamic interactivity.

## ARIA Decision Matrix

```
                      Need interactive behavior
                                 │
                   ┌─────────────┴─────────────┐
                   ▼ (Standard link/form)       ▼ (Complex accordion/tabs)
            Use <a>, <button>, <input>    Can custom element be keyboard-linked?
                                               │
                                 ┌─────────────┴─────────────┐
                                 ▼ (No)                      ▼ (Yes)
                         Inject ARIA roles            Link using aria-controls,
                       (tablist, tabpanel)            aria-expanded indicators
```

## Related resources

- `02-semantic-html.md` — native alternatives list
