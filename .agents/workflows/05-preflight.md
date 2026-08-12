# /preflight Workflow

## Purpose

Execute the final technical gate verification to determine whether a website build is unequivocally release-ready before invoking deployment workflows.

## Invocation

Slash command: `/preflight` or invoked following a clean audit pass.

## Preconditions

- Audit workflow `/audit` complete with zero `BLOCKER` or unresolved `HIGH` severity findings.
- Site build compiles cleanly (`npm run build`).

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
- `browser-qa`
- `performance`
- `accessibility`
- `seo`
- `security`
- `code-review`

Conditional:
- `graphics-webgl`
- `analytics`
- `deployment`

## Subagents

- **`qa-engineer`** — Primary executor of browser matrix tests, responsive verification, accessibility sweeps, and evidence archiving. Produces `RELEASE READY` or `NOT RELEASE READY` classification.
- **`performance-specialist`** — Verifies Core Web Vitals and bundle budget compliance as part of preflight gates.
- **`seo-specialist`** — Verifies metadata, canonical, sitemap, and structured data consistency before release.

## Resources

Progressive resource loading sequence:
1. `.agents/skills/browser-qa/resources/10-release-qa-checklist.md`
2. `.agents/skills/accessibility/resources/10-accessibility-release-checklist.md`
3. `.agents/skills/performance/resources/10-performance-regression-checklist.md`
4. `.agents/skills/seo/resources/10-seo-failure-checklist.md`
5. `.agents/skills/security/resources/10-security-release-checklist.md`
6. `.agents/skills/code-review/resources/12-release-review-checklist.md`

## Inputs

- Built application package (`dist/`)
- Multi-domain audit report from `/audit`
- Automated test runners and validation tools

## Procedure

1. Inspect workspace repository and verify clean build status.
2. Execute **Code Verification**:
   - Run `npm run check` (Astro typecheck).
   - Run `npx biome check .` (Linter/Formatter).
   - Run `npm run build` (Static production build compilation).
3. Execute **Functional Verification**:
   - Verify all page routes, navigation menus, and footers load properly.
   - Test critical contact mechanisms (forms, phone links, WhatsApp links, email links).
   - Test interactive UI components.
4. Execute **Responsive Verification**:
   - Verify layout rendering across Mobile (375px), Tablet (768px), and Desktop (1280px+).
   - Confirm touch targets meet minimum 48x48px requirements and no horizontal overflow exists.
5. Execute **Accessibility Gate**:
   - Confirm WCAG 2.2 AA compliance.
   - Verify keyboard navigation flow and visible focus rings.
   - Verify `prefers-reduced-motion` compliance and graphics fallbacks.
6. Execute **SEO Gate**:
   - Confirm unique title, description, and valid canonical URL on every page.
   - Verify sitemap generation and `robots.txt` configuration.
   - Confirm critical JSON-LD structured data validates cleanly.
   - Confirm zero accidental `noindex` tags exist on indexable pages.
   - Confirm zero business facts were fabricated.
7. Execute **Performance Gate**:
   - Verify Core Web Vitals targets (LCP ≤2.5s, INP ≤200ms, CLS ≤0.1).
   - Confirm initial JS bundle is ≤150 KB compressed.
   - Confirm media and 3D graphics payloads stay within designated budgets.
8. Execute **Security Gate**:
   - Verify no secrets or un-prefixed private keys exist in the repository or build output.
   - Verify input sanitization and secure HTTP header settings.
9. Evaluate overall readiness status.

## Outputs

- Preflight Verification Report with evidence logs
- Decision: `RELEASE READY` or `NOT RELEASE READY`

## Validation

- All preflight checklist gates evaluated with empirical proof.
- Zero false `PASS` classifications allowed.
- Any failed gate automatically marks preflight status `NOT RELEASE READY`.

## Failure Handling

- If any preflight gate fails, mark status `NOT RELEASE READY`.
- Log exact failure evidence and block execution.
- Handoff failure details back to `/build` for remediation.

## Human Approval

- Human review is required to sign off on the preflight report before triggering `/release`.

## Stop Conditions

- Preflight verification complete and report generated.
- Preflight fails any single critical gate.
- Do NOT trigger production release or modify live deployment settings.

## Handoff

`/preflight` → `RELEASE READY` Decision → `/release`

**Subagent handoff contract**: See [handoff-contracts.md — Contract 5](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/subagents/handoff-contracts.md).
