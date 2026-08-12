---
purpose: Guidelines for the factory secure development baseline.
use_when:
  - Starting any new codebase integration or feature addition
related_rules:
  - 05-security.md
  - 00-project-contract.md
---

# Security Baseline

## Baseline Strategy

The factory operates under a strict **Least Privilege** model for developers, deployment systems, and AI tools:

1. **Defense in Depth**: Do not rely on a single guardrail (e.g. sanitizing input on the client alone). Enforce server-side inputs checks too.
2. **Secrets Protection**: Secrets must never touch repository commits.
3. **Third-Party minimization**: Keep package footprints small to reduce potential vulnerability surfaces.
4. **Environment isolation**: Separate test keys from live customer keys.
