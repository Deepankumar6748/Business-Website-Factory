# /discover Workflow

## Purpose

Turn a new business/client request into a verified, structured discovery package before any planning or implementation begins.

## Invocation

Slash command: `/discover` or invoked during initial project onboarding.

## Preconditions

- Repository initialized with factory foundation.
- Client intake materials, request notes, or existing site data provided.

## Rules

- `00-project-contract.md` (Always On)
- `04-seo.md` (Domain)
- `05-security.md` (Always On)
- `07-content-quality.md` (Domain)
- `10-git-safety.md` (Always On)

## Skills

Primary:
- `project-discovery`

Supporting:
- `architecture`
- `seo`
- `ui-system`

## Subagents

- **`researcher`** — Primary execution role for business fact gathering, classification, and competitor landscape analysis. See [researcher/SUBAGENT.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/subagents/researcher/SUBAGENT.md).

## Resources

Progressive resource loading sequence:
1. `.agents/skills/project-discovery/resources/01-discovery-process.md`
2. `.agents/skills/project-discovery/resources/02-business-fact-verification.md`
3. `.agents/skills/project-discovery/resources/03-business-entity-model.md`
4. `.agents/skills/project-discovery/resources/04-audience-and-intent.md`
5. `.agents/skills/project-discovery/resources/05-content-and-asset-inventory.md`
6. `.agents/skills/project-discovery/resources/06-competitor-and-search-landscape.md`
7. `.agents/skills/project-discovery/resources/07-discovery-output-template.md`

## Inputs

- Client request notes / intake document
- Existing brand assets, logos, copy
- Existing site URL or Google Business Profile link (if available)
- Local market / competitor context

## Procedure

1. Inspect workspace repository and `.ai/` state files (`CURRENT_STATE.md`, `TASK.md`).
2. Identify project scope type (new build, redesign, feature addition, maintenance).
3. Gather available business identity information (legal name, trading name, contact, physical address, service area).
4. Identify primary and secondary products or services.
5. Identify target audience demographics, geography, and primary language preferences.
6. Identify key conversion goals (phone call, WhatsApp, form submission, quote request).
7. Inventory provided creative assets (logos, images, copy, brand colors).
8. Classify all discovered facts:
   - `VERIFIED`: Confirmed from primary source
   - `UNVERIFIED`: Present but needs client confirmation
   - `ASSUMPTION`: Inferred context requiring validation
   - `MISSING`: Unknown; blocks downstream tasks
9. Formulate explicit open questions for unverified/missing items.
10. Analyze search intent and competitor landscape.
11. Generate the structured discovery package using `07-discovery-output-template.md`.

## Outputs

- Verified Business Profile & Entity Model
- Verified vs. Unverified Fact Register
- Open Questions List for client review
- Content & Asset Inventory
- Search Intent & Audience Mapping
- Discovery Package ready for planning

## Validation

- Required facts are verified or explicitly marked `MISSING`.
- Zero fabricated business facts exist in the output.
- Fact classification adheres strictly to `02-business-fact-verification.md`.

## Failure Handling

- If critical business details (e.g. contact method, legal identity) cannot be verified and cannot safely be assumed, mark task status `BLOCKED` or `NEEDS_HUMAN_INPUT`.
- Stop execution until human clarification is received.

## Human Approval

- Human review is required to verify the open questions list and sign off on the discovery package before proceeding to planning.

## Stop Conditions

- Critical business information is missing and blocks core conversion path definition.
- Discovery output is produced and ready for review.
- Do NOT begin website implementation or architecture coding.

## Handoff

`/discover` → Verified Discovery Package → `/plan`

**Subagent handoff contract**: See [handoff-contracts.md — Contract 1](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/subagents/handoff-contracts.md).
