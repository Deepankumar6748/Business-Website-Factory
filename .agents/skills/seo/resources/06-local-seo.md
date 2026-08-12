---
purpose: Citation consistency, MAP alignment, service areas, and GBP optimization.
use_when:
  - Configuring location pages or contact forms
  - Auditing business address mapping
related_rules:
  - 04-seo.md
  - 07-content-quality.md
---

# Local SEO

## NAP Consistency (Name, Address, Phone)

- Display Name, Address, and Phone must be identical across the website footer, contact pages, JSON-LD structured data, and Google Business Profile (GBP).
- Do not abbreviate or change address strings between sources.

## Service Area Markup

If the business does not have a walk-in location but serves clients in specific regions, define the service area array in the LocalBusiness schema:

```json
"areaServed": [
  {
    "@type": "AdministrativeArea",
    "name": "Coimbatore"
  },
  {
    "@type": "AdministrativeArea",
    "name": "Tiruppur"
  }
]
```

## Review Link Integration

Link only to real GBP review targets. Do not build fake customer testimonial sections.
