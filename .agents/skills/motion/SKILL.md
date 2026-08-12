# Motion Skill

## Purpose

Select and implement appropriate animation and motion for UI interactions, page transitions, and scroll choreography — while preserving usability, accessibility, and performance. This Skill applies the factory's complexity progression to ensure the simplest effective animation technology is used.

## Use When

- Implementing component transitions or micro-interactions
- Designing scroll-driven animation or scroll choreography
- Choosing between CSS, View Transitions, Motion, or GSAP for a given effect
- Implementing page transitions with Astro View Transitions
- Building entrance/exit animations for UI sections
- Reviewing motion for reduced-motion compliance or performance impact
- Coordinating animation at boundaries with Three.js scenes

## Responsibilities

- CSS animation and transitions: the first choice for simple motion
- CSS Scroll Timeline: scroll-driven animation without JavaScript
- Astro View Transitions: page-level transitions
- Motion library: component-level animation where CSS is insufficient
- GSAP + ScrollTrigger: complex timelines, scroll choreography, sequenced scenes
- `prefers-reduced-motion`: respected in every animation implementation
- Timing and easing: appropriate, intentional motion curves
- Animation sequencing: coordinating multiple animated elements
- Performance-aware animation: compositor properties, avoiding layout-triggering properties
- Interaction motion: hover, focus, active, loading states

## Core Principles

Use the lowest-complexity animation technology capable of producing the required effect:

`CSS → CSS Scroll Timeline → Astro View Transitions → Motion → GSAP + ScrollTrigger → specialized (Rive, dotLottie)`

Escalate only when simpler technology genuinely cannot deliver the requirement.

Every animation must have a `prefers-reduced-motion` alternative — either no animation, or a reduced/static version.

Animation enhances semantic UI — it does not replace it.

## Inputs

- UI component specification and design direction
- Architecture plan (island boundaries for animated components)
- Accessibility requirements (reduced-motion policy from Accessibility Skill)
- Performance budget constraints from Performance Skill
- Graphics scene boundary information from Graphics Skill (for coordination)

## Outputs

- Motion strategy: technology selection with rationale
- Animation implementation for components and pages
- Reduced-motion variants for all animated elements
- GSAP ScrollTrigger timeline documentation where used

## Validation

- `prefers-reduced-motion` behaviour verified for every animated component
- Animation does not trigger layout or paint unnecessarily
- Interaction performance (INP) not degraded by animation
- Browser compatibility verified for Scroll Timeline / View Transitions where used

## Resources

- [01-motion-decision-framework.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/motion/resources/01-motion-decision-framework.md) — Animation tool selection tree.
- [02-css-motion.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/motion/resources/02-css-motion.md) — CSS transitions and ScrollTimeline.
- [03-view-transitions.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/motion/resources/03-view-transitions.md) — Custom route animations config.
- [04-motion-library-strategy.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/motion/resources/04-motion-library-strategy.md) — Bundling budgets for animation scripts.
- [05-gsap-and-scrolltrigger.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/motion/resources/05-gsap-and-scrolltrigger.md) — Lazy loading GSAP and timeline cleanup.
- [06-reduced-motion.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/motion/resources/06-reduced-motion.md) — Accessibility media checks setup.
- [07-animation-performance.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/motion/resources/07-animation-performance.md) — Hardware-accelerated properties list.
- [08-motion-qa.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/motion/resources/08-motion-qa.md) — Motion checklist.


## Boundaries

- Does not own Three.js scene engineering (Graphics Skill handles 3D animation)
- Does not own overall UI component design (UI System Skill)
- Does not own performance measurement (Performance Skill)
- Coordinates with Graphics Skill at scene entry/exit animation boundaries
