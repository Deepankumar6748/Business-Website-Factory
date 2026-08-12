---
purpose: Media query checks, reduced motion overrides, and accessible layout requirements.
use_when:
  - Implementing CSS or JavaScript transition properties
  - Creating animations that move, slide, or scale visual containers
related_rules:
  - 02-accessibility.md
---

# Reduced Motion

## Enforcing Reduced Motion

Every animated element must respect user accessibility settings.

## CSS Implementation

Use the `@media (prefers-reduced-motion)` query to disable or simplify animations:

```css
@media (prefers-reduced-motion: reduce) {
  *, ::before, ::after {
    animation-delay: -1ms !important;
    animation-duration: 1ms !important;
    animation-iteration-count: 1 !important;
    background-attachment: initial !important;
    scroll-behavior: auto !important;
    transition-duration: 0s !important;
    transition-delay: 0s !important;
  }
}
```

## JavaScript Implementation

Check prefers-reduced-motion matches before executing timeline code:

```javascript
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReducedMotion) {
  // Initialize GSAP timeline
}
```
