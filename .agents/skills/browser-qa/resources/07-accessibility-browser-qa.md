---
purpose: Automated axe evaluations and screen reader assertions.
use_when:
  - Running accessibility check E2E tests
related_rules:
  - 09-testing.md
  - 02-accessibility.md
---

# Accessibility Browser QA

## Automated axe-core Checks

Integrate `axe-playwright` into E2E tests:

```typescript
import { test, expect } from '@playwright/test';
import { injectAxe, checkA11y } from 'axe-playwright';

test('accessibility scan', async ({ page }) => {
  await page.goto('/contact');
  await injectAxe(page);
  await checkA11y(page, null, {
    includedImpacts: ['critical', 'serious']
  });
});
```

Ensure all scanned pages return zero errors.
- Run manual checks on elements that automated scans miss (e.g. keyboard focus flow).
