---
purpose: Structured data model for a business entity used across SEO, content, and analytics.
use_when:
  - Building the LocalBusiness JSON-LD schema
  - Populating business contact, location, and service data
  - Creating a site-wide business data object
related_rules:
  - 04-seo.md
  - 07-content-quality.md
---

# Business Entity Model

## Core fields

| Field | Required | Example |
|---|---|---|
| Legal name | Yes | "Sri Vijay Constructions Private Limited" |
| Trading/display name | Yes | "Vijay Constructions" |
| Primary phone | Yes | "+91-98765-43210" |
| WhatsApp number | If applicable | "+91-98765-43210" |
| Email | Yes | "info@vijayconstructions.com" |
| Physical address | Yes | Full street address with pin code |
| City / district | Yes | "Coimbatore, Tamil Nadu" |
| State | Yes | "Tamil Nadu" |
| Country | Yes | "India" |
| Geo coordinates | Recommended | lat/lng for LocalBusiness schema |
| Business hours | Yes | By day with open/close times |
| Service areas | Yes | Named areas or radius |
| Business type | Yes | Schema.org type (e.g., `GeneralContractor`) |
| Founded / est. year | If verified | Year only — must be verified |
| Social profiles | Yes | URLs to verified profiles |
| Google Business Profile | Recommended | Link for review/citation alignment |

## Naming convention

Use distinct fields for:
- **Legal name** — formal registered name
- **Trading name** — how the business trades publicly
- **Display name** — short form for UI and SEO titles

## Verification status

Attach a verification label to each field:
`verified` / `unverified` / `assumption` / `missing`

See `02-business-fact-verification.md`.

## Usage

This entity model feeds:
- SEO Skill: `05-structured-data.md`, `06-local-seo.md`
- Content: site header, footer, contact page
- Analytics: GA4 business configuration

## Related resources

- `02-business-fact-verification.md`
- `07-discovery-output-template.md`
