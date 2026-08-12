---
purpose: Accessible names for canvas elements, description layers, and fallback markup.
use_when:
  - Placing a canvas element in HTML
  - Documenting graphics options for screen-readers
related_rules:
  - 02-accessibility.md
  - 06-graphics-quality.md
---

# Graphics Accessibility

## Core Accessibility Rules

1. **Aria role**: Set `role="img"` or `role="application"` on canvas wrappers.
2. **Accessible Name**: Provide an `aria-label` describing the scene (e.g., `aria-label="Interactive 3D building visualizer"`).
3. **Inline fallback text**: Place readable alt content inside the canvas tag wrapper for screen readers:

```html
<canvas aria-label="Interactive 3D building model">
  <p>This is an interactive 3D model showing the exterior architecture of our building design.</p>
</canvas>
```

4. **No locked content**: Never lock essential business facts inside 3D text nodes. Put them in standard accessible HTML tags instead.
