---
description: Analytics quality constraints. Apply when implementing or reviewing analytics, tracking, or event instrumentation.
activation: model_decision
---

# Rule 08 — Analytics

## Privacy constraints

- Never send form contents, passwords, email addresses, phone numbers, or unnecessary personal information into analytics.
- Consent and privacy behavior must be configurable by project and jurisdiction.
- Do not add tracking scripts blindly. Every script must have a justified purpose.

## Implementation constraints

- Analytics must be configuration-driven wherever practical.
- Do not hardcode analytics IDs or tracking tokens in source. Use environment variables.
- Only business-critical interactions should become key events. Target approximately 3–8 key events per site.

## Standardized event vocabulary

Use these names from the factory's established event vocabulary:

| Event name | Trigger |
|---|---|
| `cta_click` | Primary call-to-action click |
| `phone_click` | Phone number interaction |
| `whatsapp_click` | WhatsApp link click |
| `email_click` | Email link click |
| `map_click` | Map/directions interaction |
| `form_start` | First form field interaction |
| `form_error` | Form validation failure |
| `form_submit` | Form successful submission |
| `generate_lead` | Confirmed lead event |
| `download` | Asset download |
| `video_start` | Video play initiated |

Do not invent custom event names for interactions covered by this vocabulary.

## Analytics stack

Established default stack (Phase 11):  
`Google Search Console + GA4 + Microsoft Clarity`

- Search Console = organic visibility.
- GA4 = acquisition, engagement, key events.
- Clarity = behavior, heatmaps, session recordings.
- GTM — add only when tag-management complexity justifies it.
- Advertising tags — only for clients actively using those channels.

## Measurement intent

Analytics must support the measurement path:  
`discovery → engagement → intent → lead → qualified lead → customer`

## Implementation detail

Detailed analytics configuration methodology belongs in the Analytics Skill (Phase 16.2B+).
