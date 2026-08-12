---
purpose: Directives for complex orchestrations, scroll trigger rules, and dynamic scene sequencing.
use_when:
  - Building multi-stage scroll animations
  - Implementing GSAP timelines
related_rules:
  - 03-performance.md
  - 06-graphics-quality.md
---

# GSAP and ScrollTrigger

## Loading Strategy

GSAP and ScrollTrigger are heavy script libraries. Do not include them in the initial landing page bundle:

- **Lazy load**: Import GSAP dynamically only inside client-side island files where animations are triggered.
- **Target check**: Ensure animation scripts execute only when the target browser supports necessary APIs.

```javascript
// Dynamic import inside client component
const { gsap } = await import('gsap');
const { ScrollTrigger } = await import('gsap/ScrollTrigger');
gsap.registerPlugin(ScrollTrigger);
```

## ScrollTrigger Constraints

- **Pinning**: Keep layout pinning simple. Avoid complex nesting of multiple pinned elements to prevent jittering.
- **Clean up**: Destroy ScrollTrigger instances when the parent container unmounts.
