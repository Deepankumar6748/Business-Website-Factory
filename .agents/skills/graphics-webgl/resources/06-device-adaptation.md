---
purpose: Adaptation rules for mobile screens, low-tier devices, and high-DPI viewports.
use_when:
  - Optimizing GPU frame rate across different client devices
  - Designing responsive layout bounds for graphics canvas
related_rules:
  - 06-graphics-quality.md
  - 03-performance.md
---

# Device Adaptation

## Quality Tiers

Assess device capability at runtime to choose appropriate graphics configurations:

- **High-Tier (Desktop with dedicated GPU)**: Enable full resolution, antialiasing, and simple dynamic lighting.
- **Mid-Tier (Modern mobile, laptop integrated graphics)**: Reduce render resolution (pixel ratio cap = 1.5), disable dynamic shadows.
- **Low-Tier (Older phone, battery saver mode)**: Disable WebGL rendering. Load the static fallback image instead.

## Code Example for DPI Capping

Always limit pixel ratio to prevent performance issues on high-DPI screens:

```javascript
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
```
