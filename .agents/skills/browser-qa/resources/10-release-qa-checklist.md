---
purpose: Pre-release verification checklists for QA testing.
use_when:
  - Validating build releases
related_rules:
  - 09-testing.md
  - 11-deployment-safety.md
---

# Release QA Checklist

## Release Verification Criteria

If any of these items are checked `FAIL`, the site cannot be deployed:

- [ ] **Functional E2E**: Forms, links, and navigation menus operate without errors.
- [ ] **Cross-Browser Matrix**: Verified layout rendering on Chromium, Firefox, and WebKit.
- [ ] **Mobile Touch Targets**: All interactive links meet the 48x48px target.
- [ ] **Axe Compliance**: Automated axe-core scans show no violations.
- [ ] **Graphics gracefully degraded**: Canvas fallbacks verified under disabled WebGL.
- [ ] **Evidence Generated**: Traces and screenshots are archived for build inspection.
