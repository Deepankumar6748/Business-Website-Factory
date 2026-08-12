---
purpose: Guidelines for diagnosing and reversing performance speed drops.
use_when:
  - Reviewing page speed metrics that have dropped below targets
related_rules:
  - 09-testing.md
  - 03-performance.md
---

# Performance Regression Checklist

## Diagnostic Verification Steps

If page performance scores drop below guidelines:

- [ ] **Check bundle changes**: Inspect recent changes to `package.json` to verify if a heavy npm library was added.
- [ ] **Check image formatting**: Verify that all recently added images run through Astro's `<Image />` component.
- [ ] **Check hydration directives**: Ensure no static text elements have been mistakenly wrapped inside interactive client components.
- [ ] **Check third-party additions**: Audit any recently added script blocks or tracking pixels.
- [ ] **Verify CLS**: Verify that all new components define fixed dimensions or aspect-ratio rules in CSS.
- [ ] **Verify GPU disposal**: Ensure unmount hooks run cleanup routines on GPU objects.
