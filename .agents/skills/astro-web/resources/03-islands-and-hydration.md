---
purpose: Guidance on configuring client directives and identifying island boundaries in Astro.
use_when:
  - Designing an interactive UI component
  - Selecting client:load, client:visible, client:idle, client:only
related_rules:
  - 03-performance.md
  - 00-project-contract.md
---

# Islands and Hydration

## Astro Islands Architecture

Astro's primary architecture compiles components down to static HTML. When interactive logic is required, Astro hydrates that component independently on the client:

```astro
---
import InteractiveNav from '../components/InteractiveNav.react';
import StaticHero from '../components/StaticHero.astro';
---

<!-- Pure static HTML, no JavaScript shipped -->
<StaticHero />

<!-- Island hydrated immediately on page load -->
<InteractiveNav client:load />
```

## Selecting client directives

Always choose the least-expensive directive:
1. **Static (default)**: Use whenever possible.
2. `client:visible`: For below-fold forms, galleries, maps, or widgets.
3. `client:idle`: For search overlays or non-essential widgets.
4. `client:load`: For header nav toggles, critical hero calculators.
5. `client:only`: When server rendering is impossible due to window/document checks.

## related_rules & thresholds

Refer to:
- Performance Skill: `04-javascript-and-hydration.md` (runtime payload targets).
