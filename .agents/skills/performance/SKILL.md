# Performance Skill

## Purpose

Engineer measurable, architecture-first performance across HTML, CSS, JavaScript, media, fonts, graphics, and third-party integrations. This Skill ensures Core Web Vitals targets and factory performance budgets are met through deliberate design — not post-hoc optimization.

## Use When

- Planning performance strategy for a new site or feature
- Optimising bundle size, hydration cost, or asset loading
- Diagnosing Core Web Vitals failures (LCP, INP, CLS)
- Running Lighthouse analysis and interpreting results
- Evaluating third-party script cost before integration
- Reviewing graphics and animation performance
- Investigating a performance regression
- Preparing for Lighthouse CI assertions

## Responsibilities

- LCP: identify LCP candidate, `fetchpriority`, image sizing, server response
- INP: interaction latency, hydration cost, long tasks
- CLS: layout shift sources, dimension reservation, font loading
- JavaScript budget: initial bundle analysis, code splitting, dynamic imports
- CSS budget: Tailwind output size, unused style elimination
- Image and video: format selection (AVIF/WebP), responsive sources, sizing, `loading` attributes
- Font loading: WOFF2, `font-display`, subsetting, preload policy
- Third-party cost: script weight, render blocking, deferred loading strategy
- Graphics cost: Three.js bundle, GPU cost, progressive activation
- Network and resource loading: preload, preconnect, fetchpriority — used selectively
- Lab measurement: Lighthouse, Chrome DevTools performance panel, bundle analysis
- Field measurement: CrUX data, Search Console Core Web Vitals report where available

## Core Principles

Performance is an architectural constraint. It is not a final optimization pass.

Do not assume — measure. Do not dismiss regressions.

**Factory thresholds (Rule 03 — canonical source):**

| Metric | Mandatory | Internal target |
|---|---|---|
| LCP | ≤ 2.5s | ≤ 2.0s |
| INP | ≤ 200ms | ≤ 150ms |
| CLS | ≤ 0.1 | ≤ 0.05 |

**Budget targets:**
- Initial JS: ≤ 150 KB compressed
- Above-fold graphics: ≤ 3 MB
- Individual 3D asset: ≤ 2 MB compressed
- 3D payload > 5 MB: requires explicit review

Lighthouse targets: Performance ≥ 90, Accessibility = 100, SEO = 100, Best Practices ≥ 95.

## Inputs

- Current site build output (`dist/`)
- `npm run build` output and bundle analysis
- Lighthouse reports (lab)
- CrUX / Search Console field data where available
- Graphics and animation implementation details

## Outputs

- Performance measurement report (by category, not a single score)
- Identified bottlenecks with concrete causes
- Optimization recommendations prioritised by impact
- Budget compliance status
- Regression investigation findings

## Validation

- Lighthouse CI assertions pass
- Core Web Vitals within thresholds
- JS bundle within budget
- No unintended render-blocking resources
- Performance measurements documented as evidence

## Resources

- [01-performance-budget-system.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/performance/resources/01-performance-budget-system.md) — CWV targets and bundle budgets.
- [02-core-web-vitals.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/performance/resources/02-core-web-vitals.md) — Diagnostic parameters for LCP/INP/CLS.
- [03-astro-performance.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/performance/resources/03-astro-performance.md) — Preloading layouts and Vite integrations.
- [04-javascript-and-hydration.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/performance/resources/04-javascript-and-hydration.md) — Bundle limits and code splitting directives.
- [05-media-and-image-performance.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/performance/resources/05-media-and-image-performance.md) — Loading properties and image formats.
- [06-font-performance.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/performance/resources/06-font-performance.md) — WOFF2 files optimization rules.
- [07-third-party-performance.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/performance/resources/07-third-party-performance.md) — Async tracking scripts injection rules.
- [08-graphics-performance.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/performance/resources/08-graphics-performance.md) — GPU draw call limit monitors.
- [09-lab-and-field-measurement.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/performance/resources/09-lab-and-field-measurement.md) — Synthetics (Lighthouse) vs real audits (CrUX).
- [10-performance-regression-checklist.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/performance/resources/10-performance-regression-checklist.md) — Speed drops audit sequence.


## Boundaries

- Does not own graphics implementation (Graphics Skill handles GPU engineering)
- Does not own animation implementation (Motion Skill handles animation engineering)
- Does not own CI/CD pipeline (Deployment Skill owns CI configuration)
- Provides performance requirements that Architecture, Graphics, and Motion Skills implement
