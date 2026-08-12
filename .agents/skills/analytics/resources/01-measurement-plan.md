---
purpose: Guidelines for defining business measurement goals and tracking objectives.
use_when:
  - Establishing conversion tracking plans for a client site
related_rules:
  - 08-analytics.md
  - 00-project-contract.md
---

# Measurement Plan

## Plan Definition

An analytics measurement plan translates business goals into trackable web events:

```
Business Goal (e.g., Get quote requests)
  ↓
User Action (e.g., Submit contact form)
  ↓
Web Event (e.g., form_submit)
```

## Structure Guidelines

1. **Identify KPI metrics**: Select what actions are business-critical.
2. **Setup tag map**: Map events to specific UI components (buttons, links, form gates).
3. **Limit tracking noise**: Do not track every scroll or mouse hover. Track intent-driven interactions.
