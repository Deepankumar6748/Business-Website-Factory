# /plan Workflow

## Purpose

Convert a verified discovery package into a technical implementation plan covering architecture, UI design system, island boundaries, performance budgets, SEO strategy, and validation gates.

## Invocation

Slash command: `/plan` or invoked after discovery package sign-off.

## Preconditions

- Verified discovery package exists from `/discover`.
- Open blocking questions resolved or explicitly accounted for.

## Rules

- `00-project-contract.md` (Always On)
- `01-code-quality.md` (Always On)
- `02-accessibility.md` (Domain)
- `03-performance.md` (Domain)
- `04-seo.md` (Domain)
- `05-security.md` (Always On)
- `06-graphics-quality.md` (Domain)

## Skills

Primary:
- `architecture`
- `ui-system`
- `astro-web`
- `seo`
- `accessibility`
- `performance`

Conditional:
- `graphics-webgl`
- `motion`
- `analytics`

## Subagents

- **`seo-specialist`** — Activated when defining SEO architecture, metadata strategy, and search intent routing.
- **`performance-specialist`** — Activated when defining performance budgets and hydration strategy.
- **`graphics-engineer`** — Activated conditionally when 3D/WebGL graphics scope is identified in the plan.

## Resources

Progressive resource loading sequence:
1. `.agents/skills/architecture/resources/01-architecture-decision-framework.md`
2. `.agents/skills/architecture/resources/02-rendering-and-hydration.md`
3. `.agents/skills/architecture/resources/03-component-boundaries.md`
4. `.agents/skills/ui-system/resources/01-design-token-architecture.md`
5. `.agents/skills/seo/resources/01-seo-architecture.md`
6. `.agents/skills/accessibility/resources/01-wcag-22-aa-baseline.md`
7. `.agents/skills/performance/resources/01-performance-budget-system.md`
8. Domain-specific resources (Graphics/Motion/Analytics) ONLY if required by project scope.

## Inputs

- Verified Discovery Package from `/discover`
- Architectural source of truth (`MASTER_BUSINESS_LANDING_PAGE_RESEARCH_TRACKER(10).md`)
- Current repository configuration

## Procedure

1. Read and digest discovery output from `/discover`.
2. Confirm all unresolved business facts are accounted for.
3. Establish site structure and information architecture (pages, routes, content collections).
4. Apply the architecture complexity progression hierarchy:
   `HTML → CSS → Astro → selective JavaScript → motion → 3D`
5. Determine page rendering strategy (Static SSG by default).
6. Map component boundaries and assign Astro island hydration directives (`client:visible`, `client:idle`, `client:load`).
7. Define UI design token architecture (OKLCH color space, fluid typography, spacing scale).
8. Define responsive viewport strategy (mobile-first, container queries).
9. Evaluate graphics and motion requirements (if justified, define fallbacks and 3D budgets).
10. Formulate SEO architecture (canonical structure, metadata rules, JSON-LD schemas).
11. Define accessibility compliance baseline (WCAG 2.2 AA, keyboard interaction rules).
12. Establish performance budgets (Core Web Vitals targets, JS bundle ≤150 KB).
13. Define analytics measurement plan (standard event vocabulary, key conversions).
14. Identify third-party dependency evaluations (must be justified by `05-dependency-decision-framework.md`).
15. Outline verification and testing plan.
16. Generate implementation plan document (`implementation_plan.md`).

## Outputs

- Comprehensive Implementation Plan (`implementation_plan.md`)
- Explicit Architectural Decisions (to be logged in `.ai/DECISIONS.md`)
- Technical Risk Matrix & Dependency Justifications

## Validation

- Plan adheres to static-first Astro architecture.
- Every hydration directive is explicitly justified.
- Performance budgets and WCAG 2.2 AA targets are clearly documented.
- No unauthorized external packages or framework escalations introduced.

## Failure Handling

- If requested requirements conflict with factory Rules or performance budgets, flag status as `NEEDS_HUMAN_APPROVAL` or `BLOCKED`.
- Document the conflict clearly with proposed architectural compromises.

## Human Approval

- **Required Gate**: If the plan introduces major framework additions, custom npm dependencies, 3D graphics complexity, or major performance tradeoffs, human approval is mandatory before proceeding to `/build`.

## Stop Conditions

- Plan requires human approval for major architectural decisions.
- Implementation plan artifact generated.
- Do NOT begin coding or modifying application source files.

## Handoff

`/plan` → Approved Implementation Plan → `/build`

**Subagent handoff contract**: See [handoff-contracts.md — Contract 1](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/subagents/handoff-contracts.md).
