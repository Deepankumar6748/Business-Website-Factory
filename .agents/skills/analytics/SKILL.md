# Analytics Skill

## Purpose

Implement lightweight, privacy-conscious business analytics and conversion measurement that supports the path from discovery through lead generation — without adding unnecessary tracking burden or transmitting personal data.

## Use When

- Planning an analytics measurement strategy for a new client site
- Instrumenting GA4 events, key events, or conversion tracking
- Configuring Microsoft Clarity for behaviour analysis
- Connecting Search Console to site or content strategy
- Implementing consent management or privacy compliance
- Reviewing whether analytics implementation is correct, complete, or leaking PII
- Adding or reviewing GTM container configuration
- Reporting or interpreting analytics data for business insights

## Responsibilities

- Measurement plan: defining what to measure and why, tied to business goals
- Event taxonomy: selecting the right events from the standard vocabulary
- Key events: identifying the 3–8 business-critical events per site
- Conversion funnel: mapping discovery → engagement → intent → lead → customer
- GA4 configuration: stream setup, events, key events, conversions
- Search Console integration: property verification, performance data
- Microsoft Clarity: setup and session analysis strategy
- Google Business Profile: for local business sites
- GTM: only when tag-management complexity justifies it
- Consent configuration: privacy-compliant collection, configurable by jurisdiction
- Analytics architecture: configuration-driven, environment-appropriate

## Core Principles

- Analytics must be configuration-driven wherever practical.
- Never send personal information unnecessarily into analytics events.
- Consent and privacy behaviour must be configurable by project and jurisdiction.
- Only business-critical interactions should become key events.

**Standard event vocabulary (Rule 08 — canonical source):**

| Event | Trigger |
|---|---|
| `cta_click` | Primary CTA click |
| `phone_click` | Phone number interaction |
| `whatsapp_click` | WhatsApp link click |
| `email_click` | Email link click |
| `map_click` | Map / directions interaction |
| `form_start` | First form field interaction |
| `form_error` | Form validation failure |
| `form_submit` | Successful form submission |
| `generate_lead` | Confirmed lead event |
| `download` | Asset download |
| `video_start` | Video play initiated |

Do not invent event names for interactions covered by this vocabulary.

## Inputs

- Discovery brief: business goals, conversion actions, audience
- Site architecture and page inventory
- Existing analytics configuration (if migrating or auditing)
- Consent and privacy requirements by jurisdiction

## Outputs

- Measurement plan document
- GA4 event taxonomy and key event selection
- Analytics configuration (environment-appropriate, not hardcoded)
- Consent configuration approach
- Business reporting framework

## Validation

- Events fire correctly in real browser (verified via browser debugger / GA4 DebugView)
- No unnecessary PII transmitted in event parameters
- Key events correctly configured in GA4
- Analytics not loading in environments where it should not (staging/dev)
- Consent behaviour verified

## Resources

- [01-measurement-plan.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/analytics/resources/01-measurement-plan.md) — Action to event mappings guidelines.
- [02-event-taxonomy.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/analytics/resources/02-event-taxonomy.md) — Standardized event keys schema.
- [03-key-events-and-conversions.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/analytics/resources/03-key-events-and-conversions.md) — GA4 conversions thresholds (3-8 conversions limit).
- [04-privacy-and-pii.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/analytics/resources/04-privacy-and-pii.md) — PII data strip constraints.
- [05-consent-strategy.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/analytics/resources/05-consent-strategy.md) — Consent Mode V2 settings.
- [06-ga4.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/analytics/resources/06-ga4.md) — Async tracking scripts injection templates.
- [07-search-console.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/analytics/resources/07-search-console.md) — DNS TXT configuration rules.
- [08-clarity.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/analytics/resources/08-clarity.md) — Clarity sessions mask configuration.
- [09-google-business-profile.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/analytics/resources/09-google-business-profile.md) — UTM tracking keys schema.
- [10-analytics-validation.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/analytics/resources/10-analytics-validation.md) — DebugView tracking verification checks.


## Boundaries

- Does not own SEO strategy (consumes search performance data from Search Console)
- Does not own business discovery (consumes verified goals from Project Discovery Skill)
- Does not own deployment configuration (analytics IDs are environment variables)
- Does not own content writing
