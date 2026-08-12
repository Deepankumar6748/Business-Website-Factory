---
purpose: Asset limits, texture compression, Draco compression, and mesh optimization targets.
use_when:
  - Loading 3D models (GLTF, GLB) or raw graphics assets
  - Optimizing render payload sizes
related_rules:
  - 06-graphics-quality.md
  - 03-performance.md
---

# Asset Budget and Optimization

## Research Basis

Phase 15 performance targets for graphics:
- **Individual 3D asset**: ≤ 2 MB compressed (GLTF/GLB with Draco).
- **Total page 3D payload**: > 5 MB requires explicit human review and justification.
- **Above-fold graphics budget**: ≤ 3 MB total.

## Compression Techniques

Ensure all 3D assets undergo the optimization pipeline before deployment:

1. **Mesh Compression**: Compress GLTF/GLB models using Draco or Meshopt compressors.
2. **Texture Optimization**: Convert large textures to KTX2 / Basis Universal format.
3. **Texture Dimensions**: Cap texture resolutions at 1024x1024 or 2048x2048 maximum. Avoid 4K textures.

## Related resources

- `01-graphics-decision-framework.md` — position-based sizing rules
