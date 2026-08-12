---
purpose: Playwright directory configuration, setup rules, and helpers.
use_when:
  - Writing Playwright test scripts
  - Modifying playwright.config.ts
related_rules:
  - 09-testing.md
  - 05-security.md
---

# Playwright Test Architecture

## Playwright Directory Layout

Structure tests within the `tests/` directory:

```
tests/
├── e2e/                     # Core user scenario tests
│   ├── contact.spec.ts      # Quote form E2E scenario
│   └── navigation.spec.ts   # Route traversal scenario
└── visual/                  # Visual regression tests
```

## Config Constraints

- Run tests in parallel to save time.
- Capture traces and screenshots only on test failures.
- **Local Server**: Configure Playwright to spin up Astro's preview server (`npm run preview`) automatically before executing tests.
