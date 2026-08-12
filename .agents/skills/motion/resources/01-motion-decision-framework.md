---
purpose: Guidelines and hierarchy for selecting the right animation toolchain based on complexity.
use_when:
  - Choosing animation libraries or styling methods
  - Reviewing scroll or transition layout animations
related_rules:
  - 00-project-contract.md
  - 03-performance.md
---

# Motion Decision Framework

## Animation Escalation Path

Always select the lowest-tier technology capable of executing the animation. Avoid importing large libraries like GSAP for simple hover effects.

```
Tier 1: CSS Transitions & Animations (Fastest, zero JS)
       ↓
Tier 2: CSS Scroll-driven Animations (ScrollTimeline, zero JS)
       ↓
Tier 3: View Transitions API (Native page-level)
       ↓
Tier 4: Lightweight Motion script (For custom scroll/spring logic)
       ↓
Tier 5: GSAP + ScrollTrigger (For complex, orchestrated visual scenes)
```

## Decisions Checklist

- Does the element animate on hover, focus, or active state? Use Tier 1.
- Is it a simple fade-in or slide-in on scroll? Use Tier 1 or Tier 2.
- Is it a multi-stage, sequential visual timeline? Use Tier 5.
