---
purpose: Guidelines for evidence-based review workflows.
use_when:
  - Performing code review audits
related_rules:
  - 01-code-quality.md
  - 00-project-contract.md
---

# Review Framework

## Evidence-Based Reviews

The factory enforces a strict **Evidence-First** review process:

- **Check Results**: Review actual validation run logs (`npm run build`, `npx biome check .`). Do not guess code outcomes.
- **Visual Evidence**: Inspect screenshots or E2E traces for interactive changes.
- **Categorization**: Report findings using clear severity levels (see `10-review-severity.md`).
