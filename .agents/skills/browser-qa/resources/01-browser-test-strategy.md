---
purpose: Guidelines for browser testing priorities and execution workflows.
use_when:
  - Planning testing schedules or E2E suites
related_rules:
  - 09-testing.md
  - 00-project-contract.md
---

# Browser Test Strategy

## Testing Hierarchy

Testing is divided into clear execution layers:

```
Unit / Linting checks (Astro check, Biome lint)
  ↓
Local E2E Tests (Playwright - Critical flows only)
  ↓
Browser Stack / Preview Tests (Responsive rendering checks)
  ↓
Visual Regression audits (Baseline comparison)
```

## Strategy Rules

- **Deterministic QA**: Tests must yield consistent results. Never write flaky selector listeners.
- **Failures**: Test failures block releases. Fix failures directly instead of disabling test blocks.
