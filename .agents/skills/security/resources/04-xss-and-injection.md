---
purpose: Rules to prevent script injection in templates.
use_when:
  - Writing dynamic HTML strings or template script injections
related_rules:
  - 05-security.md
---

# XSS and Injection

## Preventing XSS in Astro

- **Auto-escaping**: Astro templates escape HTML values inside brackets (`{value}`) automatically to prevent script execution.
- **Unsafe blocks**: Avoid using the `set:html` layout directive unless the input source has been fully sanitized using tools like DOMPurify. Never inject raw query parameters into `set:html`.
- **Attribute blocks**: Always quote attributes inside tag templates to prevent command insertions.
