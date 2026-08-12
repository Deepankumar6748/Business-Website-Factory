---
purpose: Test scenarios for link traversal, contact forms, and click logic.
use_when:
  - Verifying page interactions and inputs
related_rules:
  - 09-testing.md
  - 05-security.md
---

# Functional QA

## Core Test Scenarios

Verify the following user paths function without errors:

1. **Link Traversal**: Check that all header/footer navigation links resolve with `200 OK` status codes.
2. **Form Interaction**: Fill and submit the quote form. Verify that:
   - Valid data displays success indicators.
   - Invalid data triggers validation errors.
   - Submit triggers correct event tags.
3. **CTA Clicks**: Ensure every button triggers its correct destination.
