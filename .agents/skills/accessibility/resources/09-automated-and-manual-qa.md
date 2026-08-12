---
purpose: Testing procedures for axe automated checks and manual keyboard/focus walkthroughs.
use_when:
  - Performing E2E QA checks on components
  - Running automated accessibility test suites
related_rules:
  - 09-testing.md
  - 02-accessibility.md
---

# Automated and Manual QA

## Automated QA

- Use `axe-core` inside E2E tests (e.g. Playwright testing integrations) to run automated page scans.
- Target: Zero violations with `critical` or `serious` severity labels.

## Manual Keyboard QA

Run a manual walkthrough of every new page route using only the keyboard:

1. **Unplug the mouse**.
2. **Tab through page**: Verify visual focus outline appears on every interactive element.
3. **No focus trap**: Ensure you can navigate into and out of all dropdowns, form fields, and slide-in panels.
4. **Trigger actions**: Verify `Space` and `Enter` keys trigger button clicks and links correctly.
