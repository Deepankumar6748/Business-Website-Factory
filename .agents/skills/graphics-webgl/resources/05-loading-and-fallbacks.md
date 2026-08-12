---
purpose: Fallback guidelines for no-WebGL, loading screens, and reduced-motion modes.
use_when:
  - Creating visual loaders or error boundaries for canvas components
  - Handling prefers-reduced-motion media settings
related_rules:
  - 06-graphics-quality.md
  - 02-accessibility.md
---

# Loading and Fallbacks

## Required Fallback States

Every WebGL canvas component must implement three fallback layers:

```
           [Canvas fails to load / WebGL unsupported]
                              ↓
                [Render static fallback image]
                              ↓
              [Provide aria-text explanation]
```

1. **Loading State**: Render a lightweight skeleton or CSS loading circle while the large 3D scene compiles.
2. **Capability Fallback**: If WebGL initialization fails, hide the canvas container and display a fallback image (e.g., PNG render of the scene).
3. **Reduced Motion**: If user prefers reduced motion, freeze camera rotation or render static, non-moving graphics objects.

## Related resources

- `09-graphics-accessibility.md` — accessible tags for fallback text
