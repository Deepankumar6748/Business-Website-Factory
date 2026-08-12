---
purpose: Decision trees and criteria for when to include WebGL/WebGPU visual elements.
use_when:
  - Planning 3D or canvas graphics features
  - Evaluating if a graphical asset is necessary
related_rules:
  - 06-graphics-quality.md
  - 00-project-contract.md
---

# Graphics Decision Framework

## Decision Tree for Graphics

Only use advanced graphics when they directly support the client's business message or conversion goal.

```
                      Do we need a 3D visual?
                                 │
                   ┌─────────────┴─────────────┐
                   ▼ (No)                      ▼ (Yes)
           Use static image / CSS       Can a static rendering suffice?
                                               │
                                 ┌─────────────┴─────────────┐
                                 ▼ (Yes)                     ▼ (No)
                         Use 2D PNG/AVIF              Initialize WebGL Canvas
```

## Criteria Matrix

| Criteria | Decision |
|---|---|
| Page position | Above-fold: Keep size ≤ 3MB. Below-fold: Lazy-load context. |
| User interaction | Non-interactive: Prefer looping video/GIF or CSS animations. Interactive: Three.js. |
| Browser compatibility | Failures must degrade gracefully to static image. |
| Visual relevance | Graphics must align to brand message (e.g., construction design visualizer). |

## Related resources

- `03-webgl-webgpu-strategy.md` — technology platform choices
