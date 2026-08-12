---
purpose: Framework for selecting the simplest tech solution that satisfies requirements.
use_when:
  - Evaluating tech stack decisions
  - Choosing frameworks or dependencies
related_rules:
  - 00-project-contract.md
  - 01-code-quality.md
---

# Architecture Decision Framework

## The Simplest-Capable-Technology Principle

Always use the lowest-complexity tier of technology capable of achieving the desired user experience.

```
Tier 1: Static HTML & Vanilla CSS
       ↓
Tier 2: Astro Static Generation
       ↓
Tier 3: Astro Island + Vanilla JS
       ↓
Tier 4: Astro Island + React/Svelte (Dynamic State)
       ↓
Tier 5: Motion / View Transitions
       ↓
Tier 6: WebGL / WebGPU (Three.js)
```

## Decision Matrix

When considering a tech stack choice, apply these constraints:

| Requirement | Simplest Solution | Allowed Escalation |
|---|---|---|
| Responsive content display | Static HTML / Astro Components | None |
| Simple interaction (toggle, drawer) | CSS / Vanilla JS (No Hydration) | Vanilla JS script |
| Complex form validation | Astro Form + Vanilla Client validation | Astro Island + lightweight JS |
| Shared interactive state | Vanilla URL/Local Storage | Astro Island + React/Svelte (justified) |
| Scroll animations | CSS / Scroll-driven Animations | View Transitions / Motion / GSAP |
| Interactive 3D scene | CSS 3D | WebGL / Three.js (Progressive) |

## Related resources

- `02-rendering-and-hydration.md` — hydration strategies
- `05-dependency-decision-framework.md` — package evaluations
