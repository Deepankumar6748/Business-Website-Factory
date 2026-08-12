---
purpose: Guidelines for configuring GitHub Actions workflow steps.
use_when:
  - Setting up GitHub workflows (.github/workflows)
related_rules:
  - 09-testing.md
  - 11-deployment-safety.md
---

# GitHub CI Release Flow

## CI Pipeline Steps

Configure GitHub Actions to execute the validation pipeline on all pull requests to the target main branch:

1. **Setup Environment**: Install Node version matching `.nvmrc` or `package.json` engines.
2. **Install Dependencies**: Run clean installs (`npm ci`).
3. **Lint & Check**: Run `npx biome check .` and `npm run check`.
4. **Compile check**: Run `npm run build`.
5. **E2E Testing**: Run Playwright test suites.
6. **Lighthouse check**: Verify Page Speed scores using Lighthouse CI.
