---
purpose: Checks and commands for validating Astro configuration, compilation, and typescript compliance.
use_when:
  - Running pre-commit validation checks
  - Troubleshooting compilation issues or linting failures
related_rules:
  - 01-code-quality.md
  - 09-testing.md
---

# Astro Validation

## Mandatory Verification Sequence

Before pushing changes or marking a route complete, execute the validation suite:

1. **Type checking**: `npm run check` (runs `astro check` + type checking).
2. **Linting & Formatting**: `npx biome check .` (verifies clean styles).
3. **Build verification**: `npm run build` (ensures compilation succeeds).

## Astro Config Inspection

Check `astro.config.ts` to ensure:
- Only necessary integrations are enabled.
- `@tailwindcss/vite` Vite plugin is active for styling.
- Public paths are set correctly.

## Diagnostics

If build fails:
- Check for SSR errors in components that reference client globals (`window` or `document` inside frontmatter).
- Check `tsconfig.json` mappings if path aliases fail resolution.
- Verify schema validity in content files against definitions in `src/content/config.ts`.
