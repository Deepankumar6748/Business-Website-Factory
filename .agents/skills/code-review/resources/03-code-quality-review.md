---
purpose: Code readability, styling rules, typescript checks, and linter audits.
use_when:
  - Reviewing pull requests or component codes
related_rules:
  - 01-code-quality.md
---

# Code Quality Review

## Formatting and Typing

- **Type Safety**: Reject usage of the `any` keyword unless accompanied by a written comment explaining why native types or generics are insufficient.
- **Biome Check**: Ensure all modified files pass `npx biome check .` validation tests. No exceptions or disabled rules.
- **Code Nesting**: Check for deep nested callback logic or bloated files. Refactor large components into smaller, single-responsibility files.
- **Dead code**: Check for unused variables, commented-out blocks, or temporary files left in the commit branch.
