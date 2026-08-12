---
purpose: Performance guidelines (FPS, main thread blocking, layer isolation).
use_when:
  - Optimizing layout rendering speeds
  - Profiling scroll animation delays
related_rules:
  - 03-performance.md
---

# Animation Performance

## Compositor Optimization

Only animate properties that do not trigger layout (reflow) or paint (repaint) changes:
- `transform` (scale, translate, rotate)
- `opacity`

## Layer Isolation

Force layout paint isolation for heavy animated elements using:
`will-change: transform, opacity;`

Apply `will-change` only to elements that are actively animating. Do not apply it globally.

## Frame Rate Target

Ensure animation frame rates maintain 60 FPS.
- Avoid large calculations inside scroll listeners.
- Use `requestAnimationFrame` for custom ticker scripts.
