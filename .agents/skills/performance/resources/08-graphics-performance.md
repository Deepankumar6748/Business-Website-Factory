---
purpose: Optimization checks for WebGL canvas elements, draw call monitors, and object cleanup.
use_when:
  - Profiling 3D scene loading speeds
  - Coding visual frame rate triggers
related_rules:
  - 06-graphics-quality.md
  - 03-performance.md
---

# Graphics Performance

## GPU Budget Management

Ensure 3D graphics scenes do not lock CPU processing cycles:

1. **Draw Call Optimization**: Merge geometries where possible. Use instance rendering (`InstancedMesh` in Three.js) for duplicate objects.
2. **Dynamic Resolution**: Reduce canvas output resolution on low-performance devices or mobile screens.
3. **Loop Pausing**: Pause loop cycles when the canvas element scrolls out of the viewport.
4. **Dispose GPU items**: Clean up textures, materials, and geometries on component destroy hooks.

## Related resources

- Graphics WebGL: `07-performance-and-gpu-measurement.md` — targets checklist
- Graphics WebGL: `08-resource-disposal.md` — cleanup code
