---
purpose: How to verify, classify, and handle business facts during discovery.
use_when:
  - Evaluating whether a business claim can be used in content or structured data
  - Deciding whether to proceed with a fact or flag it as missing
related_rules:
  - 07-content-quality.md
  - 04-seo.md
---

# Business Fact Verification

## The verification imperative

Never invent business facts. AI may assist with drafting — it cannot fabricate facts.

Facts used in content, JSON-LD, or SEO metadata must be verified or explicitly flagged.

## Verification sources (in order of reliability)

1. Client-provided documents (business registration, certificates, invoices)
2. Official government/regulatory databases
3. Google Business Profile (claimed, verified listing)
4. Client's own existing website
5. Established business directories (Justdial, IndiaMART, LinkedIn company page)
6. Client confirmation in writing

## What cannot be verified by AI alone

- Awards and certifications (require certificate or official source)
- Review counts and ratings (require real platform link)
- Years in business (require client confirmation or registration date)
- Specific client/project names (require explicit client consent)
- Performance claims (require documented evidence)

## Hard failures

These must never appear without verified sources:

- Fabricated awards: "Best in City 2024"
- Invented reviews: fake testimonials
- Invented certifications: unverified ISO/MSME claims
- Invented locations: service areas not confirmed by client
- Invented business history: founding year, milestone claims

## Classification workflow

```
Claim received
  ↓
Can it be confirmed from a primary source?
  → Yes: label VERIFIED, include source reference
  → No: Can client confirm?
    → Yes: label UNVERIFIED, flag for client sign-off
    → No: label MISSING, do not use in production content
```

## Related resources

- `01-discovery-process.md` — overall sequence
- `03-business-entity-model.md` — entity data structure
