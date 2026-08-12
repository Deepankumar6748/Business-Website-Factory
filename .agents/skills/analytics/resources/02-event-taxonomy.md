---
purpose: Details on the factory event schema and parameter rules.
use_when:
  - Instrumenting custom events in client code
related_rules:
  - 08-analytics.md
---

# Event Taxonomy

## Event Nomenclature

Use only the standardized event vocabulary:

| Event Name | Description | Required Parameters |
|---|---|---|
| `cta_click` | Click on primary landing page CTA | `cta_text`, `cta_location` |
| `phone_click` | Click on mobile call link | `phone_number` |
| `whatsapp_click`| Click on WhatsApp bubble or link | `whatsapp_url` |
| `email_click` | Click on email link | `email_address` |
| `map_click` | Click to open map directions | `location_name` |
| `form_start` | User interacts with first form field | `form_id` |
| `form_error` | Form validation check fails | `form_id`, `error_type` |
| `form_submit` | Click to submit form data | `form_id` |
| `generate_lead` | User reaches final form success route | `lead_source` |
| `download` | File download event | `file_name`, `file_type` |
| `video_start` | Playback initiates on embedded video | `video_title` |

Do not write custom event names for actions that fit these default schemas.
