---
purpose: Rules for title, description, canonical link, and open graph configurations.
use_when:
  - Writing layout header metadata fields
  - Setting up route-specific meta tags
related_rules:
  - 04-seo.md
---

# Metadata and Canonical

## Core Meta Requirements

Ensure every page includes the following elements inside the HTML `<head>` tag:

```html
<title>Construction Company in Coimbatore | Vijay Constructions</title>
<meta name="description" content="Sri Vijay Constructions delivers high-quality residential and commercial construction services in Coimbatore. Get a free quote today." />
<link rel="canonical" href="https://vijayconstructions.com/services/construction" />
```

## Title Rules

- Keep title lengths between 50-60 characters (to prevent truncation on SERPs).
- Format: `Primary Keyword | Business Name` or `Primary Keyword - Location | Business Name`.

## Description Rules

- Keep description lengths between 120-160 characters.
- Must contain a clear call-to-action and primary keyword.

## Canonical Link Rules

- Always use absolute URLs.
- Match lowercase routing format. Prevent duplicate index pages (e.g. `/services` vs `/services/` must resolve to one canonical URL).
