---
purpose: Dependency updates evaluation and package checks.
use_when:
  - Reviewing additions to package.json
related_rules:
  - 01-code-quality.md
  - 05-security.md
---

# Dependency Review

## Package Auditing

- **Z-Capability**: Confirm that new npm package features cannot be built using native browser tools.
- **Audit results**: Verify that `npm audit` lists zero vulnerabilities for newly introduced packages.
- **Vite Integration**: Ensure Astro integrations align to standard Vite parameters.
- **Scope check**: Confirm that test packages are correctly placed in `devDependencies`.
