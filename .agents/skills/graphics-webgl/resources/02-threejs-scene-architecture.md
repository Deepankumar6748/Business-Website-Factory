---
purpose: Guidelines for setting up Three.js scenes, cameras, renderers, and rendering loops.
use_when:
  - Implementing Three.js component code
  - Structuring rendering loops and scene composition
related_rules:
  - 06-graphics-quality.md
  - 01-code-quality.md
---

# Threejs Scene Architecture

## Scene Setup Structure

When structuring a Three.js component, follow this modular template:

1. **Initialization**: Create the `WebGLRenderer`, `PerspectiveCamera`, and `Scene`.
2. **Resize handling**: Listen to viewport size adjustments and update aspect ratio.
3. **Loop**: Use `requestAnimationFrame` for rendering cycles. Keep computations low inside the loop.
4. **Disposal**: Bind unmount event listeners to clean up memory.

```javascript
// Keep instantiation inside container unmount handlers
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
```

## Lighting & Shadow Constraints

- Limit shadows: disable real-time shadow mapping unless essential. Use baked shadows or simple ambient light mappings.
- Clean up objects after usage (see `08-resource-disposal.md`).
