---
description: Performance as an architectural constraint. Apply when building pages, components, or graphics features.
activation: model_decision
---

# Rule 03 — Performance

## Thresholds

These thresholds are non-negotiable targets. Deviations require explicit justification and measurement.

**Core Web Vitals (mandatory pass):**
- LCP ≤ 2.5s
- INP ≤ 200ms
- CLS ≤ 0.1

**Internal preferred targets:**
- LCP ≤ 2.0s
- INP ≤ 150ms
- CLS ≤ 0.05

Measure at the 75th percentile. Use both lab (Lighthouse) and field measurements.

## Architecture constraints

- Static-first. Astro's HTML/CSS output is the performance baseline.
- Do not hydrate static components.
- `client:load` — only for genuinely critical interaction at page load.
- `client:idle` — for non-critical interaction.
- `client:visible` — for below-fold or graphics-heavy components.
- Never make essential business content dependent on WebGL/WebGPU loading.

## Asset constraints

- Prefer AVIF/WebP for raster images.
- SVG for vectors.
- Use responsive image sources with correct dimensions/aspect ratios.
- WOFF2 for fonts; limit font families and weights.
- Use `font-display` intentionally.
- Preload only genuinely late-discovered critical resources.
- Preconnect only to critical cross-origin origins.

## JavaScript constraints

- Initial JS target: ≤ 150 KB compressed.
- Dynamically import heavy libraries (Three.js, GSAP) — never ship at initial load unless required.
- Defer non-critical third parties.
- Audit every third-party integration before adding it.

## Graphics constraints

- Activate expensive 3D scenes only when in viewport.
- Pause animation when offscreen or document is hidden.
- Dispose Three.js resources when scenes are unmounted.
- Above-fold graphics target: ≤ 3 MB total.

## Validation

- Performance regressions must be investigated, not dismissed.
- Do not assume — measure.
- Detailed measurement methodology belongs in the Performance Skill (Phase 16.2B+).
