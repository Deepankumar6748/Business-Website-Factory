---
purpose: Pre-commit checklists for code audits before merging.
use_when:
  - Verifying a release candidate before merging or deploying
related_rules:
  - 11-deployment-safety.md
  - 09-testing.md
---

# Release Review Checklist

## Release Verification Items

If any of these items are checked `FAIL`, the code cannot be merged:

- [ ] **Typecheck clean**: `npm run check` returns zero errors.
- [ ] **Formatting clean**: Biome lint and format checks pass.
- [ ] **Security scan**: No secrets exist in the staged code.
- [ ] **No blocker findings**: All Blocker and High-severity review findings are resolved.
- [ ] **Build compiles**: `npm run build` succeeds.
- [ ] **Verification evidence**: Test validation logs are archived.
