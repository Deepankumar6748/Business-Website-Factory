---
purpose: Dependency audit commands and validation processes.
use_when:
  - Running vulnerability audits on node modules
related_rules:
  - 01-code-quality.md
  - 05-security.md
---

# Dependency Security

## Auditing Node Modules

- **Vulnerability Checks**: Regularly run automated package scanning checks:
  `npm audit`
- **Action**: Fix vulnerable dependencies using standard updates:
  `npm audit fix`
- **Minimize footprint**: Avoid importing unnecessary packages. Every package is a potential vector for supply chain vulnerabilities.
