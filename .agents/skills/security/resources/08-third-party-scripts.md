---
purpose: Security evaluations of third-party script integrations.
use_when:
  - Adding new widgets or external tool blocks
related_rules:
  - 05-security.md
  - 08-analytics.md
---

# Third-Party Scripts

## Integration Rules

- **Subresource Integrity (SRI)**: When loading scripts from external CDNs, include integrity hash attributes to prevent execution of modified remote assets:

```html
<script src="https://cdn.example.com/library.js" integrity="sha384-HSH..." crossorigin="anonymous"></script>
```

- **Sandbox frames**: Wrap widgets inside secure iframe containers:
  `sandbox="allow-scripts allow-same-origin"`
- **Minimize script loads**: Audit external scripts for dynamic, unverified data calls.
