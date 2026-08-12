---
purpose: Audit guidelines for third-party script integrations and loading strategies.
use_when:
  - Adding tag tracking scripts or marketing platforms
related_rules:
  - 03-performance.md
  - 05-security.md
---

# Third-Party Performance

## Loading Third-Party Scripts

Third-party integrations (marketing tags, analytics scripts, social widgets) represent common sources of performance drag.

- **Defer execution**: Use `<script defer>` or `<script async>` for all third-party code.
- **Map tracking tags**: Keep tracking scripts isolated inside Google Tag Manager (GTM) or defer loading until initial page rendering completes.
- **Self-Host**: When possible, self-host static third-party libraries rather than referencing remote CDN paths.
