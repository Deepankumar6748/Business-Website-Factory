---
purpose: Transition animations, morph layouts, and page transitions using Astro.
use_when:
  - Implementing animations across different page routes
  - Customizing Astro's transition directives
related_rules:
  - 02-accessibility.md
  - 00-project-contract.md
---

# View Transitions

## Directives

Astro provides multiple transition directives to manage element persistence and custom animation properties across pages:

- `transition:name="name"`: Links matching elements on different pages to animate morphing transition.
- `transition:animate="fade | slide | initial | none"`: Defines basic page transition styles.

## Custom Animating

Implement custom animations inside global styles:

```css
::view-transition-old(root) {
  animation: 90ms cubic-bezier(0.4, 0, 1, 1) both fade-out;
}
::view-transition-new(root) {
  animation: 210ms cubic-bezier(0, 0, 0.2, 1) both fade-in;
}
```

## Related resources

- Astro Web Skill: `06-view-transitions.md` — layout setup
