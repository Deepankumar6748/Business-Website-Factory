---
purpose: Configuration guides for GA4 conversion triggers.
use_when:
  - Setting up Google Analytics conversion goals
related_rules:
  - 08-analytics.md
---

# Key Events and Conversions

## Defining Key Events

Not all events are conversions. Key events represent actions that indicate strong customer intent:

- **Primary Conversion**: `generate_lead` (triggered by successful form submissions or thank-you page loads).
- **Secondary Key Events**: `phone_click`, `whatsapp_click`, `form_submit`.

## GA4 Conversion Mapping

Mark key events inside the Google Analytics dashboard interface to calculate client marketing return on investment (ROI). Keep the total number of conversion configurations between 3 to 8 maximum.
