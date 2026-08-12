---
purpose: Best practices for CSS transitions, keyframes, and scroll-driven animations.
use_when:
  - Styling native CSS hover, focus, or keyframe transitions
  - Implementing CSS ScrollTimeline
related_rules:
  - 01-code-quality.md
---

# CSS Motion

## Transitions and Keyframes

- Prefer native CSS transitions for hover, focus, and state changes.
- Focus on hardware-accelerated CSS properties (`transform`, `opacity`, `filter`). Avoid transitions on layout-triggering properties (`width`, `height`, `margin`, `top`, `left`).

## Scroll-Driven Animations

For scroll animations, use modern CSS scroll-driven animation features:

```css
@keyframes slide-in {
  from { transform: translateY(50px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.scroll-animated-card {
  animation: slide-in linear both;
  animation-timeline: view();
  animation-range: entry 10% cover 30%;
}
```

This avoids scroll event listener overhead on the main thread.
