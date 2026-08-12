---
purpose: Event firing audits, debug view operations, and PII checks.
use_when:
  - Validating analytics implementations
related_rules:
  - 09-testing.md
  - 08-analytics.md
---

# Analytics Validation

## Validation Protocol

Before finalizing analytics setup:

1. **Verify ID variables**: Check that tracking tags utilize correct environment keys in production builds.
2. **DebugView Walkthrough**: Click all primary CTAs, links, and submit forms. Verify that corresponding events (`cta_click`, `form_submit`) fire successfully inside the GA4 debug panel.
3. **Confirm PII block**: Check that event parameters do not transmit personal customer details.
4. **Environment check**: Verify that analytics tracking tags are disabled in development environments.
