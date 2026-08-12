---
purpose: Categorization guidelines for review severity levels.
use_when:
  - Assigning severity levels to code review findings
related_rules:
  - 01-code-quality.md
---

# Review Severity

## Severity Classifications

When logging code review findings, assign one of these categories:

| Severity Level | Definition | Merge Status |
|---|---|---|
| **Blocker** | Build/type compile errors, security holes, metadata noindex errors, fabricated claims. | Blocks merge. |
| **High** | Performance regressions, missing fallback states, visual layout bugs. | Fix before merge. |
| **Medium** | Missing test coverage, minor layout warnings. | Fix before production launch. |
| **Low** | Code structure improvements, minor styling overrides. | Allowed to merge. |
| **Suggestion** | Optional optimization ideas. | Allowed to merge. |
