---
purpose: Canvas fallbacks, aria-text labels, and alternative visual indicators.
use_when:
  - Developing 3D WebGL / WebGPU scene containers
related_rules:
  - 02-accessibility.md
  - 06-graphics-quality.md
---

# Graphics Accessibility

## Accessible Canvas Markup

Always wrap canvas element descriptions using semantic fallback HTML inside the `<canvas>` tag structure:

```html
<canvas id="visualizer-3d" aria-label="3D Interior Design Visualizer">
  <p>Your browser does not support WebGL. Here is a description of the 3D visualizer: It showcases a modern residential living room layout with wooden flooring and light gray walls.</p>
</canvas>
```

## Essential Data Isolation

Never display core business data (pricing, phone numbers, contact address info) solely within a canvas or WebGL text layout. Ensure this data exists in searchable, indexable DOM text tags.
