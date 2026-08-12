# Code Review Skill

## Purpose

Review implementation quality against the factory's architecture, Rules, performance, accessibility, security, and maintainability requirements. Code Review produces prioritised, evidence-based findings — not superficial pass/fail opinions.

## Use When

- Reviewing a PR or proposed code change
- Auditing AI-generated implementation before acceptance
- Reviewing a major refactor or architecture change
- Conducting a pre-release implementation audit
- Reviewing third-party or borrowed code before integration
- Evaluating whether a dependency is correctly used and necessary

## Responsibilities

- Architecture conformance: does the implementation follow the factory's Astro-first, progressive-enhancement model?
- Maintainability: is the code readable, focused, and appropriately modular?
- Duplication: is logic duplicated or does it have a canonical location?
- Unnecessary dependencies: are new packages justified?
- TypeScript: does the implementation pass strict mode? Are types precise?
- Biome: does the implementation pass linting and formatting checks?
- Security: secrets exposure, input validation, unsafe patterns, MCP permissions
- Accessibility: semantic HTML, ARIA usage, keyboard, focus, reduced-motion
- Performance: unnecessary JavaScript, hydration cost, asset budget compliance
- SEO: metadata, canonical, noindex risk, structured data accuracy
- Test coverage: are critical interactions tested? Is test evidence present?
- Regression risk: does the change break existing behaviour?
- Diff quality: is the change focused or does it contain unrelated modifications?

## Core Principles

Review evidence, not just code appearance. A passing lint check does not mean a review is complete.

**Findings are categorised as:**

| Level | Meaning |
|---|---|
| **Blocker** | Must be fixed before merge. Build/type failures, security vulnerabilities, accessibility hard failures, SEO blockers, fabricated content. |
| **High** | Should be fixed before merge. Significant performance regression, missing fallbacks, incorrect architecture, missing validation. |
| **Medium** | Fix before production. Technical debt, missing tests, suboptimal patterns, accessibility warnings. |
| **Low** | Improvement opportunity. Minor style issues, optional refactors, documentation gaps. |
| **Suggestion** | Optional enhancement. |

## Inputs

- Code diff or implementation files under review
- Relevant Rules from `.agents/rules/`
- Build and validation output (`npm run check`, `npx biome check .`, `npm run build`)
- Playwright and Lighthouse CI results where available
- Architecture decisions from `.ai/DECISIONS.md`

## Outputs

- Prioritised findings list (Blocker / High / Medium / Low / Suggestion)
- Each finding: file, line reference, Rule or principle violated, required action
- Summary: overall readiness and blockers for merge/release

## Validation

- All Blocker findings resolved before merge
- Validation suite passes: typecheck, Biome, build
- Critical domain Skills consulted for specialist findings (SEO, Accessibility, Performance, Security)

## Resources

- [01-review-framework.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/code-review/resources/01-review-framework.md) — Evidence-based reviews.
- [02-architecture-review.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/code-review/resources/02-architecture-review.md) — Islands and progressive enhancement.
- [03-code-quality-review.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/code-review/resources/03-code-quality-review.md) — Strict types and Biome formatting.
- [04-security-review.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/code-review/resources/04-security-review.md) — Secrets and sanitization audits.
- [05-accessibility-review.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/code-review/resources/05-accessibility-review.md) — Heading orders and focus walkthroughs.
- [06-performance-review.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/code-review/resources/06-performance-review.md) — Bundle budgets and hydration reviews.
- [07-seo-review.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/code-review/resources/07-seo-review.md) — Metadata and structured data audits.
- [08-test-review.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/code-review/resources/08-test-review.md) — Playwright test coverage.
- [09-dependency-review.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/code-review/resources/09-dependency-review.md) — Dependency addition audits.
- [10-review-severity.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/code-review/resources/10-review-severity.md) — Blocker/High/Medium/Low/Suggestion guidelines.
- [11-ai-generated-code-review.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/code-review/resources/11-ai-generated-code-review.md) — Rules for agent changes.
- [12-release-review-checklist.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/code-review/resources/12-release-review-checklist.md) — Merging verification checklist.


## Boundaries

- Does not replace specialist domain Skills — escalates to them for deep findings
- Does not perform automated testing (consumes test output from Browser QA and Lighthouse)
- Does not make architecture decisions — flags architecture violations and defers to Architecture Skill
- Does not merge code — produces evidence for human decision on merge/reject
