---
description: Validation and testing constraints. Applies to all tasks — validation is mandatory before completion.
activation: always_on
---

# Rule 09 — Testing

## Completion standard

A task is not complete until appropriate validation has been run and passed.  
Never report a task as done without validation evidence.

## Minimum validation (every code task)

Run all three before marking a coding task complete:

```bash
npm run check        # Astro TypeScript check
npx biome check .    # Biome lint + format
npm run build        # Astro static build
```

## Failure handling

- Report failures accurately. Do not hide, suppress, or work around failures.
- Investigate the actual cause of a failure.
- Do not weaken configuration or checks merely to obtain green output.
- A suppressed failure is a hidden defect.

## Browser QA (when applicable)

Apply when building interactive UI, forms, or graphics:

- Test critical CTA and form functionality in a real browser.
- Verify keyboard accessibility manually for new interactive components.
- Playwright Test is the factory's deterministic browser QA tool (Phase 16 browser QA stage).

## Accessibility validation (when applicable)

- Automated checks are necessary but not sufficient.
- axe-core integrated with Playwright is the established automated accessibility tool.
- Manual keyboard/focus review is required for interactive components.

## Performance validation (when applicable)

- Lighthouse is the primary lab performance tool.
- Lighthouse CI enforces assertions in CI (Phase 16 CI stage).
- Do not rely on a single Lighthouse score — report by category.

## Visual regression (when applicable)

- Use controlled, deterministic scene states for graphics.
- Do not demand pixel-perfect GPU snapshots for nondeterministic animated scenes.
- Do not automatically update visual baselines to make a test pass.

## AI repair loop

When test evidence is available:
- Test results must be machine-readable for AI analysis.
- CI should generate structured evidence: screenshots, traces, DOM snapshots, Lighthouse JSON, axe results.
- AI-driven repair attempts must be bounded. Persistent failures require human review.

## Scope

This Rule covers the validation and evidence standard.  
Detailed Playwright, Lighthouse CI, and browser testing methodology belongs in the Testing Skill (Phase 16.2B+).
