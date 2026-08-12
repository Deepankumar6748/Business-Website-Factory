---
description: Persistent engineering quality constraints for all code written in this factory.
activation: always_on
---

# Rule 01 — Code Quality

## TypeScript

- TypeScript strict mode must be maintained. Do not weaken `tsconfig.json`.
- Do not use `any` without justification. Prefer precise types.
- Run `astro check` (or `npm run check`) to verify type correctness before completion.

## Code structure

- Write small, focused modules with single clear responsibilities.
- Avoid unnecessary abstractions. Solve the actual problem.
- Avoid duplicate logic. A constraint should have one canonical location.
- Preserve source ownership of important components. Do not replace owned component code with opaque UI package dependencies without justification.

## Linting and formatting

- Biome is the code quality tool. Do not introduce ESLint or Prettier.
- Run `npx biome check .` before completion.
- Apply `npx biome check --write .` to fix auto-fixable issues.
- Do not suppress Biome rules merely to pass validation.

## Dependencies

- Do not install packages that duplicate existing Astro, TypeScript, or browser capabilities.
- Remove unused dependencies. Do not accumulate dead code or dead packages.
- No secrets in source code. No API keys in committed files.

## Completion standard

- Validation must pass before a task is reported as complete.
- Minimum validation: `npm run check` + `npx biome check .` + `npm run build`.
- Report the actual cause of any failure. Do not weaken checks to obtain green output.
- Dead code must not be left behind after refactoring.
