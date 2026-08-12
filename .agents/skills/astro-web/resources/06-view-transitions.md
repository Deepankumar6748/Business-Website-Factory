---
purpose: Guidance on configuring Astro View Transitions and page transitions safely.
use_when:
  - Implementing page-level view transitions in Astro
  - Handling dynamic component state during transitions
related_rules:
  - 00-project-contract.md
  - 02-accessibility.md
---

# View Transitions

## View Transitions Setup

Astro includes a native router wrapper for page transitions. Add it in the base layout:

```astro
---
import { ClientRouter } from 'astro:transitions';
---
<head>
  <ClientRouter />
</head>
```

## State Persistence

During view transitions, elements can be persisted across route changes using `transition:persist`:

```astro
<!-- Persists state of interactive audio/video or island across page navigation -->
<audio src="/bg-music.mp3" controls transition:persist />
```

## Accessibility and reduced-motion

View Transitions can trigger accessibility issues if focus is lost or if motion is too aggressive.
- Ensure focus transitions correctly (handled by default in ClientRouter, but verify).
- Respect `prefers-reduced-motion` settings. View Transitions will automatically adapt, but ensure custom transition animations are similarly configured.

## Related resources

- Motion: `03-view-transitions.md` — animation details
