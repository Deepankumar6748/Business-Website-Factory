---
purpose: Pre-commit checklists for preventing WCAG violations.
use_when:
  - Verifying a release candidate before merging or deploying
related_rules:
  - 02-accessibility.md
  - 11-deployment-safety.md
---

# Accessibility Release Checklist

## Release Criteria Check Items

If any of these items are checked `FAIL`, the site cannot be deployed:

- [ ] **Native Buttons**: No static tags (div, span) are used for click triggers without correct ARIA settings and keyboard handlers.
- [ ] **Contrast Verification**: Checked text contrast on all page sections meets WCAG AA standards.
- [ ] **Focus Ring Visibility**: Focus outlines are visible on all interactive components when tabbed.
- [ ] **Form Labels**: Every input element has a corresponding `<label>` tag.
- [ ] **Canvas Fallback**: WebGL scenes contain fallback description text.
- [ ] **Reduced Motion**: Page motion respects user system motion constraints.
- [ ] **Axe Scan**: Automated axe testing reports zero critical errors.
