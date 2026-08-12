---
purpose: Rules for animation adjustments and prefers-reduced-motion media query usage.
use_when:
  - Adding motion or transitions to layout files
related_rules:
  - 02-accessibility.md
  - 06-graphics-quality.md
---

# Motion and Reduced Motion

## Reduced Motion Guidelines

- Users with motion sensitivity configure their browsers/operating systems to limit movement.
- **CSS Rule**: Enforce `prefers-reduced-motion` to halt sliding, zoom-in, scaling, or parallax layouts. Replace them with instant fade or static visual displays.

## Auto-play Constraints

- Carousel elements must include a pause/play control button if they automatically slide.
- Video backdrops must not autoplay if they contain rapid cuts or flash elements. Keep video movements minimal.
