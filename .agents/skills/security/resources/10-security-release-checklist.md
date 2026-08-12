---
purpose: Pre-release verification checklists for security.
use_when:
  - Running final validation sweeps before production release
related_rules:
  - 05-security.md
  - 11-deployment-safety.md
---

# Security Release Checklist

## Release Criteria Check Items

If any of these items are checked `FAIL`, the site cannot be deployed:

- [ ] **No committed secrets**: Checked that no environment files (`.env`) or raw keys are staged.
- [ ] **Secure Variables**: Ensure all browser variables use `PUBLIC_` prefixes correctly.
- [ ] **Sanitized forms**: Input fields escape HTML characters to block script injections.
- [ ] **Clean Dependency Scan**: `npm audit` shows zero critical vulnerabilities.
- [ ] **CSP Configured**: Content Security Policy is defined.
- [ ] **HTTPS Enforced**: HSTS settings are active in the build config.
- [ ] **No unauthorized shell permissions**: AI tool access stays within workspace scopes.
