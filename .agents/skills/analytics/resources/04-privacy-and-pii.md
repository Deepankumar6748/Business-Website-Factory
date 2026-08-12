---
purpose: Guidelines for preventing PII leaks into analytics tags.
use_when:
  - Instrumenting form inputs or URL queries
related_rules:
  - 08-analytics.md
  - 05-security.md
---

# Privacy and PII

## Strict PII Constraints

**Personally Identifiable Information (PII)** must never be transmitted to Google Analytics or Microsoft Clarity.

- **Prohibited fields**: Name, email address, physical location details, phone numbers, search input variables.
- **Form Inputs**: Never track user input keys in real time.
- **URL Parameter Strip**: Configure page scripts to strip query variables containing emails or checkout details from the page URL string before passing data to analytics tools.
