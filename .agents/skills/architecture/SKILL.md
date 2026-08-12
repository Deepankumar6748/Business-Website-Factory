# Architecture Skill

## Purpose

Select the simplest architecture capable of satisfying a project's requirements while preserving the factory's Astro-first, progressive-enhancement model. This Skill governs technology selection, rendering strategy, and structural decisions before implementation begins.

## Use When

- Planning a new website or major feature
- Evaluating technical requirements against the factory stack
- Choosing rendering or hydration strategy for a page or component
- Deciding whether a new dependency or framework integration is justified
- Determining where client-side behaviour belongs
- Resolving conflicts between simplicity and capability requirements

## Responsibilities

- Rendering strategy: static, SSR, hybrid — and the rationale
- Static-first architecture: HTML/CSS as the default output
- Astro Islands: identifying what needs hydration and what does not
- Hydration boundaries: assigning `client:load`, `client:idle`, `client:visible` deliberately
- Content architecture: typed local content vs. CMS vs. headless — per project need
- Component ownership: source-owned vs. third-party component decision
- Dependency decisions: evaluating whether a package is justified
- Technology complexity: applying the progression `HTML → CSS → Astro → selective JS → motion → 3D`
- Integration boundaries: where Astro, React Islands, Three.js, GSAP interact
- Project structure: directory layout, module boundaries, configuration

## Core Principles

Apply the lowest-complexity technology capable of producing the required experience:
`HTML → CSS → Astro → selective JS → Motion/GSAP → Three.js → WebGPU`

Adding complexity must be justified by a concrete requirement that simpler technology cannot satisfy.

Prefer official/first-party integrations. Avoid duplicate technology stacks.

## Inputs

- Project brief and discovery output
- Feature requirements and client needs
- Current repository structure
- Existing `astro.config.ts`, `tsconfig.json`, `package.json`

## Outputs

- Architecture plan with justified decisions
- Component boundary map
- Hydration strategy documentation
- Technology selection rationale
- Identified risks or complexity escalations

## Validation

- No unnecessary JavaScript introduced
- No premature or unjustified dependencies installed
- Static output verified with `npm run build`
- TypeScript passes `npm run check`
- Architecture decisions recorded in `.ai/DECISIONS.md`

## Resources

- [01-architecture-decision-framework.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/architecture/resources/01-architecture-decision-framework.md) — Simplest capable technology framework.
- [02-rendering-and-hydration.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/architecture/resources/02-rendering-and-hydration.md) — Page rendering and Astro Island settings.
- [03-component-boundaries.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/architecture/resources/03-component-boundaries.md) — Layout, page, section boundaries.
- [04-content-architecture.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/architecture/resources/04-content-architecture.md) — Content Collections schemas.
- [05-dependency-decision-framework.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/architecture/resources/05-dependency-decision-framework.md) — Evaluating third-party npm packages.
- [06-progressive-enhancement.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/architecture/resources/06-progressive-enhancement.md) — Visual fallbacks and scaling layers.
- [07-project-structure.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/architecture/resources/07-project-structure.md) — Project directory layout guidelines.


## Boundaries

- Does not replace specialist implementation knowledge from Astro, UI, Graphics, SEO, Performance, or Security Skills
- Does not make deployment decisions (consumes Deployment Skill)
- Does not implement UI components or content (coordinates with those Skills)
