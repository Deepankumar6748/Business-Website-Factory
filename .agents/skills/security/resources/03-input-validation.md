---
purpose: Sanitization rules for forms, email structures, and numbers.
use_when:
  - Authoring form inputs or API route parameters
related_rules:
  - 05-security.md
  - 01-code-quality.md
---

# Input Validation

## Sanitization Standards

All inputs from client forms, search fields, or URL query parameters must be validated before processing:

1. **Email inputs**: Validate format constraints using standard regular expressions or email schemas (e.g., zod validation).
2. **Text inputs**: Strip raw HTML markup symbols (`<`, `>`, `&`, `"`, `'`) to prevent tag injection.
3. **Numeric inputs**: Cast variables directly to numbers and check bounds boundaries before execution.

## Related resources

- `04-xss-and-injection.md` — injection vector definitions
