---
description: Graphics quality constraints. Apply when building or reviewing Three.js, WebGL, WebGPU, GSAP, or canvas components.
activation: model_decision
---

# Rule 06 — Graphics Quality

## Progressive enhancement

- Graphics are progressive enhancement. They are never the primary delivery mechanism for business information.
- HTML content must remain functional and meaningful without WebGL/WebGPU.
- Every graphics component must have a working fallback for: no-WebGL, reduced-motion, mobile, and loading/failure states.

## Technology baseline

- WebGL 2 is the baseline for advanced 3D graphics.
- WebGPU is a progressive enhancement, not a universal dependency.
- Do not assume WebGPU is automatically faster than WebGL for any given use case.
- Three.js is the default 3D engine. React Three Fiber is available for island contexts.

## Loading strategy

- Dynamically import heavy graphics libraries (Three.js, GSAP) — never bundle at initial page load unless explicitly justified.
- Use `client:visible` for graphics-heavy Astro Islands.
- Activate expensive 3D scenes only when in viewport.
- Pause animation when the scene is offscreen or the document is hidden.

## Resource management

- Dispose Three.js resources (geometries, materials, textures, renderers) when components unmount.
- Measure draw calls, triangle count, texture memory, and GPU memory where relevant.
- Do not accumulate GPU resources across navigation events.

## Asset budget

- Individual 3D asset target: ≤ 2 MB compressed.
- Total 3D payload > 5 MB for a single page requires explicit human review and justification.
- Above-fold graphics target: ≤ 3 MB total (shared with Rule 03).

## Graphics-specific accessibility

- Advanced graphics components must not block critical content rendering.
- `prefers-reduced-motion` must be respected. Provide static or reduced alternatives.
- Screen readers must not encounter empty or inaccessible canvas elements without a text alternative.

## Implementation detail

Detailed Three.js, GSAP, WebGL, and WebGPU implementation methodology belongs in the Graphics Skill (Phase 16.2B+).
