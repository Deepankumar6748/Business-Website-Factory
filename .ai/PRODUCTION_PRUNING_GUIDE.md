# Production Pruning & Capability Removal Governance — Business Website Factory

**Document Path:** `.ai/PRODUCTION_PRUNING_GUIDE.md`  
**Status:** Authoritative Production Governance Contract  
**Scope:** Mandatory operating procedure for developers and AI agents converting the master factory template into a minimized client production website.

---

## 1. Master Template vs. Production Client Project

Understanding the distinction between the master template and a client production repository is critical:

### Master Factory Template (`Business-Website-Factory`)
- A comprehensive engineering template containing optional capabilities, reusable components, multi-viewport test suites, 3D WebGL progressive graphics fallbacks, typed content collections, and factory-level tooling.
- It contains the **super-set of capabilities** required to build diverse business landing pages.

### Production Client Project (`client-website-repo`)
- A specific business landing page derived from the master factory template.
- It MUST contain **ONLY the capabilities, source files, components, tests, configuration, and dependencies actually required by that client**.
- It MUST NOT carry unused architectural baggage, dead code, or unneeded npm packages.

---

## 2. Core Pruning Principle

> **Core Rule:** If a capability is not required by a specific client website, remove its source implementation completely rather than merely hiding it with `.gitignore`.

### Proper `.gitignore` Usage:
`.gitignore` is strictly reserved for generated artifacts, environment secrets, and local developer files:
- `node_modules/`
- `dist/`
- `.env`, `.env.local`
- `test-results/`, `playwright-report/`
- `.lighthouseci/`, `.astro/`, `.wrangler/`

### Misuse of `.gitignore` (FORBIDDEN):
Do NOT use `.gitignore` to hide:
- Unused Astro components
- Unused Three.js 3D graphic scenes
- Unused content collections or JSON schemas
- Unused Playwright E2E tests
- Unused npm packages or configuration files

*An unused source file that remains in version control is still part of the repository architecture. If a client does not use a feature, prune its source code.*

---

## 3. Capability Inventory & Classification Matrix

Before pruning a client repository, classify every factory capability using this matrix:

| Capability | Factory Source Path | Mandatory for All Clients? | Pruning Action if Unused |
|---|---|---|---|
| **Core Astro Page Shell** | `src/layouts/`, `src/pages/index.astro` | `REQUIRED` | **Must NEVER be removed.** |
| **OKLCH Design Tokens** | `src/styles/global.css` | `REQUIRED` | **Must NEVER be removed.** |
| **Typed Business Entity** | `src/content/business/entity.json` | `REQUIRED` | Update content; do not remove. |
| **SEO Engine & JSON-LD** | `src/seo/`, `src/components/seo/` | `REQUIRED` | **Must NEVER be removed.** |
| **Accessibility Baseline** | `src/components/navigation/SkipLink.astro`, `:focus-visible` | `REQUIRED` | **Must NEVER be removed.** |
| **Services Collection** | `src/content/services/`, `ServicesSection.astro` | `OPTIONAL` | Remove collection & component if client has no services section. |
| **FAQs Collection** | `src/content/faqs/` | `OPTIONAL` | Remove collection & FAQ generator if client has no FAQ section. |
| **Testimonials Collection**| `src/content/testimonials/` | `OPTIONAL` | Remove collection if client has no reviews section. |
| **Three.js / 3D Graphics** | `src/graphics/`, `GraphicBoundary.astro` | `OPTIONAL` | Follow **3D Pruning Cascade** (Section 4). |
| **Visual Regression Tests** | `tests/e2e/visual.spec.ts` | `OPTIONAL` | Remove spec file if visual snapshotting is disabled. |

---

## 4. Cascading Dependency-Aware Pruning (Case Study: Three.js)

Pruning must be **dependency-aware**. Deleting a top-level component without deleting its supporting infrastructure leaves dead code and orphaned packages.

### Example: Pruning Three.js (If client does NOT require 3D WebGL graphics)

If a client project does NOT use 3D graphics, execute this cascading removal sequence:

1. **Delete Component:** `src/components/graphics/GraphicBoundary.astro`
2. **Delete Graphics Source Modules:**
   - `src/graphics/client/mountGraphic.ts`
   - `src/graphics/client/disposal.ts`
   - `src/graphics/registry/index.ts`
   - `src/graphics/scenes/HeroAbstractScene.ts`
   - `src/graphics/types.ts`
   - Entire directory: `src/graphics/`
3. **Delete Tests:** `tests/e2e/graphics.spec.ts`
4. **Remove Page References:** Remove `<GraphicBoundary>` import and usage from `src/pages/index.astro` and `src/components/sections/HeroSection.astro`.
5. **Prune npm Packages:**
   - Remove `three` from `dependencies` in `package.json`.
   - Remove `@types/three` from `devDependencies` in `package.json`.
6. **Regenerate Lockfile:** Run `npm install` to clean `package-lock.json`.

---

## 5. Forensic Reference Analysis Protocol

Before deleting any candidate file during production pruning, perform this 10-step reference check:

1. **Direct Imports:** `grep_search` for `import ... from 'path/to/file'` across `src/`.
2. **Dynamic Imports:** Search for `import('path/to/file')`.
3. **Astro Component Tags:** Search for `<ComponentName` in `.astro` layouts and pages.
4. **Content Collection Schemas:** Check `src/content.config.ts` for collection definitions (`defineCollection`).
5. **Package Imports:** Check `package.json` for corresponding `dependencies` or `devDependencies`.
6. **Configuration References:** Search `astro.config.ts`, `tsconfig.json`, `biome.json`, `.lighthouserc.json`, `playwright.config.ts`.
7. **Test References:** Search `tests/e2e/` for test imports or selector queries targeting the component.
8. **CI/CD Workflow References:** Search `.github/workflows/ci.yml` for script or path references.
9. **Security Headers:** Check `public/_headers` for CSP/connect-src allowlists.
10. **Build Output:** Verify `dist/` bundle after test deletion.

*Only delete a file when reference analysis proves zero remaining active consumers.*

---

## 6. Dependency Pruning (`package.json`)

After pruning unused source code, audit `package.json`:

1. Remove any npm dependency whose importing source files were deleted (e.g. `three`, `@types/three`).
2. Do **NOT** remove packages required by build tooling (`astro`, `@astrojs/sitemap`, `@tailwindcss/vite`, `tailwindcss`, `typescript`, `@biomejs/biome`, `@playwright/test`, `@axe-core/playwright`, `@lhci/cli`).
3. Run `npm install` to update `package-lock.json`.

---

## 7. Test Suite Pruning (`tests/e2e/`)

Quality gates MUST adapt to the pruned client architecture:

- **ALWAYS RETAIN (Core Gates):**
  - `tests/e2e/smoke.spec.ts` (Universal page integrity)
  - `tests/e2e/seo.spec.ts` (Head tags, JSON-LD, sitemap, robots)
  - `tests/e2e/a11y.spec.ts` (Axe WCAG 2.2 AA scan, keyboard navigation)
  - `tests/e2e/responsive.spec.ts` (Viewport overflow across 390px to 1440px)
- **REMOVE ONLY IF CAPABILITY REMOVED:**
  - `tests/e2e/graphics.spec.ts` (Delete ONLY if Three.js graphics system was pruned).
  - `tests/e2e/visual.spec.ts` (Delete ONLY if visual snapshot testing is disabled for client).

---

## 8. `dist/` Production Boundary Verification

After pruning, run a production build and inspect `dist/`:

```bash
$env:PUBLIC_SITE_URL="https://clientdomain.com"; npm run build
```

Verify `dist/` contains **ONLY**:
- Static HTML (`index.html`)
- Sitemaps (`sitemap-index.xml`, `sitemap-0.xml`) and `robots.txt`
- Edge security headers (`_headers`)
- Favicons (`favicon.ico`, `favicon.svg`)
- Compiled CSS and required JS chunks (`_astro/`)

*Verify that 0 bytes of deleted capability chunks, test runners, or CI scripts leak into `dist/`.*

---

## 9. Mandatory Post-Pruning Verification

After completing production pruning on a client repository, execute the full validation suite:

```bash
# 1. Typecheck Astro & Content Schemas
npm run check

# 2. Biome Linting & Formatting Check
npx biome check .

# 3. Static Production Build Test
$env:PUBLIC_SITE_URL="https://example.com"; npm run build

# 4. Playwright E2E QA Test Suite
npm run test:e2e:all

# 5. Lighthouse CI Performance Gate
npm run lhci
```

*All 5 commands MUST pass with zero errors before handing over the pruned client site.*

---

## 10. Production Pruning Checklist for Developers & AI Agents

When cloning this template for a client:
- [ ] Classified all capabilities as `REQUIRED`, `OPTIONAL`, or `NOT REQUIRED`.
- [ ] Deleted unused section components and pages.
- [ ] Deleted unused graphics modules and Three.js scenes if 3D is not required.
- [ ] Removed unused dependencies from `package.json` and updated `package-lock.json`.
- [ ] Pruned corresponding spec files from `tests/e2e/`.
- [ ] Verified `dist/` production boundary (0 unused assets/chunks).
- [ ] Verified `npm run check` (0 errors).
- [ ] Verified `npx biome check .` (0 errors).
- [ ] Verified `npm run build` (Clean build).
- [ ] Verified `npm run test:e2e:all` (All remaining tests pass).
- [ ] Verified `npm run lhci` (Performance ≥ 95).
