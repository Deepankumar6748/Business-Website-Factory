# /build Workflow

## Purpose

Execute the approved technical implementation plan to construct website layouts, pages, components, styles, and assets in clean, validated increments.

## Invocation

Slash command: `/build` or invoked after implementation plan approval.

## Preconditions

- Approved implementation plan exists from `/plan`.
- Repository clean and workspace validation tests passing.

## Rules

- `00-project-contract.md` (Always On)
- `01-code-quality.md` (Always On)
- `02-accessibility.md` (Domain)
- `03-performance.md` (Domain)
- `04-seo.md` (Domain)
- `05-security.md` (Always On)
- `06-graphics-quality.md` (Domain)
- `07-content-quality.md` (Domain)
- `08-analytics.md` (Domain)
- `09-testing.md` (Always On)
- `10-git-safety.md` (Always On)

## Skills

Primary:
- `astro-web`
- `ui-system`
- `architecture`
- `code-review`

Conditional:
- `graphics-webgl`
- `motion`
- `seo`
- `accessibility`
- `performance`
- `analytics`
- `security`

## Subagents

- **`graphics-engineer`** — Activated when the approved plan includes WebGL/Three.js graphics. Produces canvas components with fallback states and GPU disposal hooks. See [graphics-engineer/SUBAGENT.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/subagents/graphics-engineer/SUBAGENT.md).
- **`seo-specialist`** — Activated for metadata injection, canonical URL setup, and JSON-LD structured data implementation. See [seo-specialist/SUBAGENT.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/subagents/seo-specialist/SUBAGENT.md).

## Resources

Progressive resource loading sequence:
1. `.agents/skills/astro-web/resources/02-astro-components-and-layouts.md`
2. `.agents/skills/ui-system/resources/01-design-token-architecture.md`
3. `.agents/skills/ui-system/resources/06-component-patterns.md`
4. `.agents/skills/astro-web/resources/03-islands-and-hydration.md`
5. Additional resources loaded dynamically per active construction task.

## Inputs

- Approved Implementation Plan from `/plan`
- Design tokens & asset files
- Discovery package fact register

## Procedure

1. Inspect workspace repository and current `.ai/` state.
2. Read approved implementation plan and identify next construction task block.
3. Activate required domain Skills and load corresponding resources progressively.
4. Construct layout shells (`src/layouts/`) and core page structures (`src/pages/`).
5. Implement design system tokens in `src/styles/global.css` using Tailwind v4.
6. Build source-owned UI components (`src/components/ui/`) with strict TypeScript props.
7. Construct page sections (`src/components/sections/`) ensuring semantic HTML markup.
8. Apply island hydration directives strictly as specified in the approved plan.
9. Implement progressive graphics / animations with mandatory fallback states if required by plan.
10. Inject verified SEO metadata, JSON-LD structured data, and accessibility attributes.
11. Execute local validation suite (`npm run check`, `npx biome check .`, `npm run build`) after every logical block.
12. If a validation check fails, immediately fix the underlying issue before writing new code.
13. Update `.ai/CURRENT_STATE.md`, `.ai/TASK.md`, and `.ai/CHANGELOG.md` upon completing key milestones.

## Outputs

- Implemented Astro layouts, pages, components, and styles
- Clean build compilation output (`dist/`)
- Updated `.ai/` project state tracking files

## Validation

- `npm run check` — 0 errors, 0 warnings.
- `npx biome check .` — 0 lint/format errors.
- `npm run build` — Clean static build compilation.
- Zero unhandled exceptions or hidden failures.

## Failure Handling

- If a build failure occurs, diagnose the exact log evidence.
- Do NOT suppress lints, comment out failing tests, or use `any` workarounds merely to force a green build.
- If ambiguity or plan conflict arises, mark task `BLOCKED` or `NEEDS_HUMAN_INPUT` and stop execution.

## Human Approval

- Required if implementation requires deviating from the approved architecture plan or introducing new packages.

## Stop Conditions

- Implementation block is complete and all local validation gates pass cleanly.
- Unresolved compilation error or architectural blocker encountered.
- Do NOT proceed to full site deployment or automated release.

## Handoff

`/build` → Implemented & Validated Website → `/audit`

**Subagent handoff contracts**: See [handoff-contracts.md — Contract 2 & 3](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/subagents/handoff-contracts.md).
