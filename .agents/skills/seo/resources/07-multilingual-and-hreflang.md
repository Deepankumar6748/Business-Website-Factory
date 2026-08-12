---
purpose: URL mappings, hreflang bidirectional mappings, and locale redirects.
use_when:
  - Structuring a multilingual site route structure
  - Injecting language translation alternate tags
related_rules:
  - 04-seo.md
  - 07-content-quality.md
---

# Multilingual and Hreflang

## Target URL Structure

For multilingual sites, use subfolder structures rather than browser cookie or header-based redirects:
- English (default): `vijayconstructions.com/`
- Tamil: `vijayconstructions.com/ta/`

## Hreflang Tag Requirements

Every multilingual page must reference all other language equivalents using bidirectional links in the document `<head>`:

```html
<link rel="alternate" hreflang="en" href="https://vijayconstructions.com/services" />
<link rel="alternate" hreflang="ta" href="https://vijayconstructions.com/ta/services" />
<link rel="alternate" hreflang="x-default" href="https://vijayconstructions.com/services" />
```

Ensure all references are exact, valid canonical URLs.
- Tamil content must use native local phrases, not literal English translations.
