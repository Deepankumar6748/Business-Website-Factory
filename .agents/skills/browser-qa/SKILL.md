# Browser QA Skill

## Purpose

Perform deterministic, real-browser validation of functional behaviour, responsive layout, visual correctness, accessibility, and graphics states — producing structured evidence for AI diagnosis and human review.

## Use When

- Validating a page or feature before a PR or release
- Running or writing Playwright E2E tests
- Testing responsive layout across breakpoints and device types
- Verifying form submission, navigation, and critical CTA functionality
- Running visual regression checks
- Testing browser compatibility across the factory's target matrix
- Verifying graphics fallback, reduced-motion, and no-WebGL states
- Investigating a test failure with traces, screenshots, or DOM snapshots

## Responsibilities

- Playwright Test: test authoring, running, debugging
- Browser matrix: Chromium, Firefox, WebKit (desktop); Mobile Chrome, Mobile Safari
- Functional QA: navigation, forms, CTAs, interactive components
- Responsive QA: layout across breakpoints, touch targets, reflow
- Visual regression: controlled snapshots, diff review
- Accessibility browser checks: axe-core integration in Playwright
- Graphics state testing: WebGL success, no-WebGL fallback, reduced-motion, mobile
- Evidence collection: screenshots, traces, DOM snapshots, Lighthouse JSON, axe results
- CI integration: Playwright in GitHub Actions
- Bounded repair loop: structured evidence for AI diagnosis; persistent failures escalate to human review

## Core Principles

- QA produces evidence, not just pass/fail status.
- Visual baselines must never be automatically updated merely to make a test pass.
- Do not demand pixel-perfect GPU snapshots for nondeterministic animated scenes — use deterministic scene states and DOM assertions.
- Expensive cross-browser tests belong in PR/release tiers, not every local iteration.
- Persistent failures require human review — the AI repair loop is bounded.

**Browser matrix:**
- Desktop: Chromium, Firefox, WebKit
- Mobile: Mobile Chromium, Mobile WebKit

## Inputs

- Built Astro site (`npm run build` + `npm run preview` or Netlify/Cloudflare preview URL)
- Feature specification and acceptance criteria
- Existing Playwright test suite
- Visual regression baseline snapshots
- Accessibility requirements from Accessibility Skill

## Outputs

- Playwright test results with pass/fail status
- Failure evidence: screenshots, traces, DOM snapshots
- Visual diff reports
- axe-core accessibility results
- Structured diagnostic summary for AI analysis or human review

## Validation

- All critical E2E tests pass
- Zero critical axe violations
- Visual diffs reviewed and approved (not auto-accepted)
- Graphics fallback states confirmed
- Responsive behaviour confirmed across matrix

## Resources

- [01-browser-test-strategy.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/browser-qa/resources/01-browser-test-strategy.md) — E2E vs visual test flows.
- [02-playwright-test-architecture.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/browser-qa/resources/02-playwright-test-architecture.md) — Folder layout and playwright execution files.
- [03-browser-matrix.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/browser-qa/resources/03-browser-matrix.md) — Desktop/mobile target breakpoints.
- [04-functional-qa.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/browser-qa/resources/04-functional-qa.md) — Page link traversal scenarios.
- [05-responsive-qa.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/browser-qa/resources/05-responsive-qa.md) — Touch targets sizing and layout reflow.
- [06-visual-regression.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/browser-qa/resources/06-visual-regression.md) — Baseline updates constraints.
- [07-accessibility-browser-qa.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/browser-qa/resources/07-accessibility-browser-qa.md) — Axe automated check specs.
- [08-graphics-fallback-qa.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/browser-qa/resources/08-graphics-fallback-qa.md) — WebGL disablement simulation rules.
- [09-evidence-and-traces.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/browser-qa/resources/09-evidence-and-traces.md) — Traces viewer debugging.
- [10-release-qa-checklist.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/browser-qa/resources/10-release-qa-checklist.md) — Release testing checklist.


## Boundaries

- Does not own performance strategy (uses Lighthouse for evidence; Performance Skill owns strategy)
- Does not own accessibility policy (Accessibility Skill owns; Browser QA runs automated checks)
- Does not own deployment (tests against preview/staging, not production directly)
- Does not automatically update baselines without human approval
