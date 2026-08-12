---
purpose: Hydration cost minimization, bundle size checks, and code splitting.
use_when:
  - Auditing client-side bundle sizes
  - Writing interactive component files
related_rules:
  - 03-performance.md
  - 01-code-quality.md
---

# JavaScript and Hydration

## Minimizing Hydration Overhead

Every component hydrated using client directives (`client:load`, `client:visible`) blocks the main thread during page execution.

1. **Isolate Islands**: Keep interactive components as small as possible. Wrap static layouts inside standard Astro components.
2. **Defer JS**: Avoid loading heavy third-party packages (e.g., library modules, animation scripts) on document load. Use dynamic imports inside client-side components to resolve packages only when triggered by user interaction.
3. **Check Bundles**: Enforce initial JS bundle size limits (≤ 150 KB compressed). Run bundle analysis tests during PR evaluations.
