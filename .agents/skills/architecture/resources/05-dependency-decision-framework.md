---
purpose: Rules and evaluations for selecting, approving, and installing third-party npm packages.
use_when:
  - Considering installing a new dependency
  - Reviewing dependency footprint in package.json
related_rules:
  - 05-security.md
  - 01-code-quality.md
  - 03-performance.md
---

# Dependency Decision Framework

## Evaluation Checklist

Before running `npm install <package>`, answer these questions:

1. **Native capability**: Can this be done using native Web APIs, modern CSS, or standard Astro features? (If yes, do not install).
2. **Aesthetics & UI**: Does this duplicate Tailwind v4 capabilities?
3. **Bundle size**: What is the bundle size impact? (Target: avoid packages >50KB unless it is a core dependency like Three.js).
4. **Security**: Has the package been updated recently? Does it have known vulnerabilities?
5. **Astro compatibility**: Is it compatible with Astro's server-first model? (Does it crash on SSR?).

## Approval Workflow

- **Authorized Foundation Stack**: `astro`, `typescript`, `@tailwindcss/vite`, `tailwindcss`, `@biomejs/biome`, `@astrojs/check`.
- **Deferred Stack (Phase-specific)**: GSAP, Three.js, Playwright.
- **Prohibited Stack**: Alternate build toolchains, redundant CSS frameworks, heavy state management libraries.

## Related resources

- `01-architecture-decision-framework.md` — tech choices
- Security Skill: `07-dependency-security.md` — security auditing
