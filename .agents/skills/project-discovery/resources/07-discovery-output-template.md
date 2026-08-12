---
purpose: Template for organizing and presenting discovery output to downstream skills.
use_when:
  - Completing the project discovery phase
  - Structuring the final discovery brief
related_rules:
  - 07-content-quality.md
  - 00-project-contract.md
---

# Discovery Output Template

## 1. Project Overview

- **Client Name**: [Client display name]
- **Industry/Vertical**: [e.g., General Contracting, Retail]
- **Target Launch Date**: [Date]

## 2. Business Entity Model

*Populate using fields from `03-business-entity-model.md`. Mark each as `verified`, `unverified`, `assumption`, or `missing`.*

```json
{
  "business": {
    "name": {
      "legal": "[Legal Name]",
      "display": "[Trading/Display Name]"
    },
    "contact": {
      "phone": "[Phone Number]",
      "whatsapp": "[WhatsApp Number]",
      "email": "[Email Address]"
    },
    "location": {
      "address": "[Full Physical Address]",
      "city": "[City]",
      "state": "[State]",
      "zip": "[Pin Code]"
    }
  }
}
```

## 3. Goals & Key Conversions

- **Primary CTA**: [e.g., Call phone, submit quote request form]
- **Success Metrics**: [e.g., Lead count, zero-friction path validation]

## 4. Open Questions & Missing Facts

1. [Question 1] — *Blocks: [Downstream feature]*
2. [Question 2] — *Blocks: [Downstream feature]*

## Related resources

- `01-discovery-process.md` — process steps
- `03-business-entity-model.md` — details on entity schema
