---
purpose: Guidelines and specifications for the Astro Content Layer collections and business content data model.
use_when:
  - Defining business entity schemas in src/content/config.ts
  - Structuring business facts, services, FAQs, and testimonials
  - Preparing structured data for SEO and layout components
related_rules:
  - 00-project-contract.md
  - 04-seo.md
  - 07-content-quality.md
---

# Content Model & Schema Specification

## Overview

The Business Website Factory uses an Astro-native Content Layer architecture (`src/content/config.ts`) as the typed source of truth for business data. Content schemas are decoupled from UI components and layout templates.

---

## Content Collections Architecture

```
src/content/
├── config.ts            # Canonical Zod schemas for all collections
├── business/            # Business identity, contact, hours, social, trust signals
├── services/            # Coded offerings/services schemas
├── faqs/                # Frequently asked questions schemas
└── testimonials/        # Verified client reviews schemas
```

---

## Canonical Collections

### 1. `business` Collection
Maintains the canonical business entity model:
- `legalName`, `tradingName`, `displayName`, `description`, `tagline`
- `businessType` (Schema.org type e.g. `LocalBusiness`, `Organization`)
- `verificationStatus` (`verified`, `provided-unverified`, `derived`, `missing`)
- `contact`: `phone`, `whatsapp`, `email`, `address`, `geo` (lat/lng), `serviceArea`
- `hours`: Day of week, opens, closes
- `social`: Verified profile URLs
- `trustSignals`: `foundedYear`, `certifications`, `awards`

### 2. `services` Collection
Maintains business offerings:
- `title`, `tagline`, `description`, `category`
- `featured` boolean, `features` list, `targetAudience` list
- `verificationStatus`

### 3. `faqs` Collection
- `question`, `answer`, `category`, `order`

### 4. `testimonials` Collection
- `authorName`, `authorRole`, `companyName`, `content`, `rating`, `verificationStatus`

---

## Fact Safety & Verification Principle

To adhere to Rule 07 (Content Quality) and prevent AI hallucination:
- Every entity and testimonial schema includes an explicit `verificationStatus` field.
- Never invent awards, certifications, client reviews, years of experience, or physical addresses.
- Downstream SEO and JSON-LD components consume ONLY fields with `verified` or explicit status.

---

## Upstream & Downstream Dependencies

```
Discovery Brief (/discover)
      ↓
src/content/ (Typed Content Layer)
      ↓
Astro Page Shell (Phase 16.6 — Layouts & Header/Footer)
      ↓
SEO Engine (Phase 16.8 — Head Tags & JSON-LD Generators)
```
