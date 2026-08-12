---
purpose: Secrets audits, input validation checks, and CSP compliance reviews.
use_when:
  - Performing security audits on new features
related_rules:
  - 05-security.md
---

# Security Review

## Critical Security Verification

- **Secrets**: Scan commits to ensure no API keys, private domains, or environment variables (`.env`) are staged.
- **DOM Safety**: Ensure no unescaped strings are passed to `set:html` directives without sanitization.
- **Input Sanitization**: Confirm that form handlers sanitize client inputs before storage or processing.
- **Third-Party CDNs**: Verify that all external scripts use Subresource Integrity (SRI) attributes.
