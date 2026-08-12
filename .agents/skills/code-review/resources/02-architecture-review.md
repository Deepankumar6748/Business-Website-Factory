---
purpose: Conformity checks for Astro-first, progressive enhancement, and hydration strategy.
use_when:
  - Auditing structural layout or file placements
related_rules:
  - 00-project-contract.md
---

# Architecture Review

## Core Conformance Checks

- **Astro-First**: Ensure page routes compile to static HTML by default. SSR must be justified.
- **Progressive Enhancement**: Verify that critical content and forms are accessible if JavaScript fails to load.
- **Islands Boundaries**: Check that interactive client components are isolated and wrapped inside correct hydration directives (`client:visible`, `client:load`).
- **File Structure**: Verify that layout files, pages, and components reside in their correct directories.
