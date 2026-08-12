# /audit Workflow

## Purpose

Perform a structured, multi-domain quality review of the implemented website against factory Rules, architecture decisions, and specialist domain standards.

## Invocation

Slash command: `/audit` or invoked following site build completion.

## Preconditions

- Build workflow `/build` complete and `npm run build` passing.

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
- `11-deployment-safety.md` (Domain)

## Skills

Primary:
- `code-review`
- `accessibility`
- `performance`
- `seo`
- `security`
- `browser-qa`

Conditional:
- `graphics-webgl`
- `motion`
- `analytics`
- `deployment`

## Subagents

- **`seo-specialist`** — Executes SEO domain audit (metadata, canonical, JSON-LD, sitemap). Produces structured findings.
- **`performance-specialist`** — Executes performance domain audit (bundle sizes, CWV estimates, hydration). Produces measurement evidence.
- **`qa-engineer`** — Executes functional QA, responsive, accessibility, and graphics fallback audit. Produces test matrix results.

## Resources

Progressive resource loading sequence:
1. `.agents/skills/code-review/resources/01-review-framework.md`
2. `.agents/skills/code-review/resources/10-review-severity.md`
3. Domain-specific audit resources loaded as each category is audited:
   - Accessibility: `.agents/skills/accessibility/resources/09-automated-and-manual-qa.md`
   - Performance: `.agents/skills/performance/resources/09-lab-and-field-measurement.md`
   - SEO: `.agents/skills/seo/resources/09-technical-seo-audit.md`
   - Security: `.agents/skills/security/resources/01-security-baseline.md`

## Inputs

- Implemented codebase and build output (`dist/`)
- Discovery package & implementation plan
- Validation command outputs

## Procedure

1. Inspect current workspace state and build artifacts.
2. Audit **Architecture**: Verify Astro-first structure, static default, and island hydration boundary rationale.
3. Audit **Code Quality**: Run `npm run check` and `npx biome check .`. Verify strict TypeScript compliance and absence of dead code.
4. Audit **Accessibility**: Verify semantic HTML, keyboard focus visibility, contrast ratios, and `prefers-reduced-motion` compliance.
5. Audit **Performance**: Verify bundle sizes (initial JS ≤150 KB), asset sizes, and image optimization.
6. Audit **Graphics & Motion** (if present): Verify WebGL fallbacks, reduced-motion overrides, and GPU disposal hooks.
7. Audit **SEO**: Check title, description, canonical link, JSON-LD validity, hreflang, sitemap, and verify no business facts were fabricated.
8. Audit **Analytics**: Check event taxonomy, key conversion triggers, and confirm zero PII leakage.
9. Audit **Security**: Scan for exposed secrets, verify environment variable prefixes (`PUBLIC_`), and check input sanitization.
10. Audit **Content Integrity**: Verify brand voice alignment and absence of template filler.
11. Categorize all findings into severity levels:
    - `BLOCKER`: Must be resolved before merge/release.
    - `HIGH`: Should be resolved before merge/release.
    - `MEDIUM`: Resolve before production release.
    - `LOW`: Improvement opportunity.
    - `SUGGESTION`: Optional optimization.
12. Classify status for each category: `PASS`, `FAIL`, `NOT APPLICABLE`, or `NOT TESTED`.
13. Generate comprehensive Audit Report.

## Outputs

- Categorized Multi-Domain Audit Report
- Prioritized Remediation Action List

## Validation

- Every audit finding is supported by concrete empirical evidence.
- No untested category is marked `PASS`.
- Findings are mapped to canonical Rule/Skill definitions.

## Failure Handling

- If `BLOCKER` or `HIGH` findings are discovered, set workflow result to `FAILED`.
- Report exact issues to trigger remediation via `/build`.

## Human Approval

- Human review is required to evaluate audit findings, approve remediation scope, or accept low/suggestion recommendations.

## Stop Conditions

- Audit complete and report generated.
- Audit does NOT automatically modify source code or bypass `BLOCKER` findings.

## Handoff

`/audit` → Audit Report → `/build` (for fixes) OR `/preflight` (if clean)

**Subagent handoff contracts**: See [handoff-contracts.md — Contracts 2, 3, 4, 5](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/subagents/handoff-contracts.md).
