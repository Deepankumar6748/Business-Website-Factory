---
description: Universal contract of the Master Website Factory. Applies to every task in this repository.
activation: always_on
---

# Rule 00 — Project Contract

## Factory identity

This is the Master AI Website Factory. Every task in this repository must respect the following constraints without exception.

## Architecture constraints

- **Astro-first.** Astro is the primary framework. Do not introduce Next.js or React as the primary application layer.
- **Static-first.** HTML/CSS is the default output. Client JavaScript is added only when genuinely justified.
- **Progressive enhancement.** `HTML → CSS → Astro → selective JS → GSAP → Three.js`. Add complexity only when simpler technology cannot achieve the requirement.
- **Selective hydration.** Use Astro Islands. Do not hydrate static components. Hydration directives must be chosen deliberately.
- **TypeScript strict.** All TypeScript must pass strict mode. Do not weaken the TypeScript configuration.
- **Tailwind CSS v4.** Styling uses Tailwind v4 via `@tailwindcss/vite`. `@astrojs/tailwind` is the deprecated Tailwind v3 integration and must never be installed.
- **Semantic design tokens.** Design values are expressed as CSS custom properties/semantic tokens, not hardcoded values.
- **Biome.** Linting and formatting use Biome. Do not add ESLint or Prettier.

## Quality constraints

- **Accessibility is architecture.** WCAG 2.2 AA is the minimum baseline. Accessibility is not final polish.
- **SEO is architecture.** Build-time SEO is a first-class engineering concern, not a checklist.
- **Performance is an architectural constraint.** Do not treat performance as a final optimization pass.
- **Validation is mandatory.** Never claim a task is complete without validation evidence.
- **Human review for significant changes.** Plans for major architectural changes require explicit approval before execution.

## Technology constraints

- Prefer the simplest technology capable of achieving the required result.
- Prefer official/first-party integrations over community alternatives.
- Do not install dependencies that duplicate existing capabilities.
- Do not install future-stage dependencies prematurely.
- Avoid unnecessary runtime JavaScript.

## Content and graphics constraints

- Business meaning must exist in HTML and accessible content.
- Visual effects enhance semantic content. They do not replace it.
- Essential business information must never depend on canvas, WebGL, or WebGPU.

## Tooling constraints

- Use least-privilege tooling.
- Scoped MCP permissions. Never default to unrestricted `mcp(*)`.
- Production deployment, DNS changes, and destructive operations require explicit human approval.

## Source of truth

The Phase 1–15 research tracker is the architectural source of truth:  
`MASTER_BUSINESS_LANDING_PAGE_RESEARCH_TRACKER(10).md`

Do not redesign established architecture without reference to it.  
If a genuine conflict is found, stop and report it — do not silently change the architecture.
