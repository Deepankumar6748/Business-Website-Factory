---
purpose: Guidelines for progressive complexity escalation based on client requirements.
use_when:
  - Planning interactive, graphic, or animation features
  - Making decision on whether a feature should use complex tech
related_rules:
  - 00-project-contract.md
  - 06-graphics-quality.md
---

# Progressive Enhancement

## Escalation Path

Always design and implement from the bottom up. Do not start at the top.

```
                  ┌───────────────────────────────┐
                  │ Tier 4: Three.js/WebGL (3D)  │
                  └───────────────▲───────────────┘
                                  │ (Fallback required)
                  ┌───────────────┴───────────────┐
                  │ Tier 3: Motion/GSAP (Anim)   │
                  └───────────────▲───────────────┘
                                  │ (Semantic transition)
                  ┌───────────────┴───────────────┐
                  │ Tier 2: Astro Islands & JS    │
                  └───────────────▲───────────────┘
                                  │ (Dynamic interaction)
                  ┌───────────────┴───────────────┐
                  │ Tier 1: Semantic HTML/CSS     │
                  └───────────────────────────────┘
```

## Hard Requirements

1. **Usability**: The site must be fully usable, readable, and navigable if client JavaScript fails to execute or is disabled.
2. **Contrast and SEO**: Primary business facts, contact options, services, and locations must exist in Tier 1.
3. **Graphics Fallbacks**: If Tier 4 fails to initialize (no WebGL support), Tier 1 must render a static graphic, image, or CSS fallback.

## Related resources

- `01-architecture-decision-framework.md` — stack escalation
- Graphics WebGL Skill: `05-loading-and-fallbacks.md` — graphics fallbacks
