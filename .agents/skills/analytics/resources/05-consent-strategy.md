---
purpose: Rules for consent banners and geographical compliance.
use_when:
  - Implementing user cookie policy screens
related_rules:
  - 08-analytics.md
  - 05-security.md
---

# Consent Strategy

## Consent Mode V2 Compliance

Ensure client analytics comply with regional privacy regulations (GDPR, CCPA):

1. **Default State**: Disable tracking cookies before user consent is confirmed.
2. **Opt-in Banner**: Show a clear cookie consent banner option if required by the target jurisdiction.
3. **Variable Modes**: Support simple updates to toggle GA4 analytics behavior based on selections:
   - `ad_storage` (denied/granted)
   - `analytics_storage` (denied/granted)
