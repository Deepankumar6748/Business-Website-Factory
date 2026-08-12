---
purpose: JSON-LD validation, Organization, LocalBusiness, and site structured schemas.
use_when:
  - Injecting structured JSON-LD schemas inside page head tags
  - Testing JSON-LD schema objects
related_rules:
  - 04-seo.md
  - 07-content-quality.md
---

# Structured Data

## JSON-LD Structuring

Use JSON-LD format for all structured data. Inject it into the page layout:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Sri Vijay Constructions",
  "image": "https://vijayconstructions.com/logo.png",
  "@id": "https://vijayconstructions.com/#localbusiness",
  "url": "https://vijayconstructions.com",
  "telephone": "+91-98765-43210",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "123 Main Road",
    "addressLocality": "Coimbatore",
    "addressRegion": "Tamil Nadu",
    "postalCode": "641001",
    "addressCountry": "IN"
  }
}
</script>
```

## Validation Constraints

- Schema details must match visible page content exactly.
- Never write fictitious ratings, awards, or location listings in structured schema.
- Validate structured output using official Google Rich Results testing frameworks.
