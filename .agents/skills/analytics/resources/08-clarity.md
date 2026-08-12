---
purpose: Rules for screen recordings, mask properties, and Clarity integration.
use_when:
  - Setting up Microsoft Clarity tracking scripts
related_rules:
  - 08-analytics.md
  - 05-security.md
---

# Clarity

## Clarity Settings

Microsoft Clarity captures scroll behaviors, hover maps, and session recordings to assess layout friction.

- **Masking Rules**: Always enable **Strict Masking** settings inside the Clarity setup configuration. This automatically hides all dynamic text and input values from recorded playback files to protect visitor privacy.
- **Script Deferral**: Defer execution of the Clarity load script block until main document render completes.
