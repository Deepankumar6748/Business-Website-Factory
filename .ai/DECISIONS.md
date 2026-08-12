# Architectural Decisions

Key decisions extracted from Phase 1–15 research. Not a full duplicate of the research tracker.

---

## D-01: Framework — Astro

**Decision:** Astro is the primary framework.  
**Rationale:** Static-first, HTML/CSS default, selective hydration (islands), first-class TypeScript, excellent SEO, Tailwind v4 support via Vite plugin.  
**Rejected:** Next.js as the primary framework (React-centric, more complex default output).  
**Phase:** 13

---

## D-02: Tailwind CSS v4 via @tailwindcss/vite

**Decision:** Tailwind CSS v4 is integrated via the `@tailwindcss/vite` Vite plugin, not `@astrojs/tailwind`.  
**Rationale:** `@astrojs/tailwind` is the legacy Tailwind v3 integration. Tailwind v4 uses a Vite plugin architecture. The CSS entrypoint uses `@import "tailwindcss"`.  
**Rejected:** `@astrojs/tailwind` (deprecated for v4).  
**Phase:** 16.1

---

## D-03: TypeScript strict

**Decision:** TypeScript strict mode via `astro/tsconfigs/strict`.  
**Rationale:** Deterministic quality gate, catches errors at build time.  
**Phase:** 13

---

## D-04: Biome (not ESLint + Prettier)

**Decision:** Biome is the code quality tool (linting + formatting).  
**Rationale:** Single fast tool, no configuration conflicts, official Astro recommendation.  
**Phase:** 13

---

## D-05: Cloudflare as default deployment target

**Decision:** Cloudflare Pages/Workers is the default deployment for new business sites.  
**Rationale:** Unlimited static sites/bandwidth on free tier, global CDN, Workers for SSR, integrated security (Turnstile, WAF), Cloudflare Web Analytics.  
**Secondary:** Netlify (first-class Astro support, deploy previews, portability).  
**Rejected:** GitHub Pages (restricts commercial use), Vercel Hobby (non-commercial only).  
**Phase:** 15

---

## D-06: CMS not included by default

**Decision:** No CMS installed by default. Astro Content Layer handles typed local content.  
**When to add:** Only when a client has a demonstrated need for live editing.  
**Options if needed:** TinaCMS (Tier 1 git-backed), Sanity (Tier 2 headless), Storyblok.  
**Phase:** 5, 13

---

## D-07: No global state library

**Decision:** No global state library (no Redux, no Zustand, no Jotai) by default.  
**Rationale:** Static-first Astro pages have minimal JavaScript. Islands are self-contained.  
**Phase:** 13

---

## D-08: AI/MCP least privilege

**Decision:** Antigravity operates under least privilege. Production deployment, DNS, and destructive operations require explicit human approval.  
**Phase:** 8, 12, 15

---

## D-09: Graphics as progressive enhancement

**Decision:** Three.js/WebGL/WebGPU are progressive enhancements. Essential business content must exist in HTML.  
**Required fallbacks:** mobile, reduced-motion, no-WebGL, loading/failure.  
**Phase:** 3, 7, 13

---

## D-10: WCAG 2.2 AA baseline

**Decision:** WCAG 2.2 Level AA is the minimum accessibility target for every generated site.  
**Phase:** 8, 14

---

## D-11: Rules architecture

**Decision:** Workspace Rules are short, focused persistent constraints. Each Rule addresses one domain. No giant master Rule.  
**Canonical separation:**  
- Rules = short persistent constraints (always or model_decision activated)  
- Skills = deep specialist know-how (loaded on demand, Phase 16.2B)  
- Workflows = repeatable orchestration (slash commands)  
- Deterministic tooling = deterministic validation (scripts, CI, hooks, tests)  
**Rules created:** 00-project-contract, 01-code-quality, 02-accessibility, 03-performance, 04-seo, 05-security, 06-graphics-quality, 07-content-quality, 08-analytics, 09-testing, 10-git-safety, 11-deployment-safety  
**Phase:** 16.2A

---

## D-12: Skill architecture

**Decision:** Skills are focused, reusable specialist knowledge packages. Each Skill covers one domain.  
**Structure:** `SKILL.md` is the concise activation/interface layer (manifest). Deep references and resources belong in `resources/` and are loaded progressively only when the Skill is active.  
**Principle:** Skills must not duplicate Rules, `.ai/` state, Workflows, or MCP configuration.  
**14 Skills created:** project-discovery, architecture, astro-web, ui-system, graphics-webgl, motion, seo, accessibility, performance, analytics, browser-qa, security, deployment, code-review  
**Phase:** 16.2B-1

---

## D-13: Progressive specialist knowledge architecture

**Decision:** Specialist knowledge is stored in focused, small resource files inside each Skill's `resources/` directory and loaded progressively by the agent only when required.  
**Implementation:** 129 resource files created across 14 Skills, starting with metadata blocks. Skills SKILL.md manifests list their corresponding resource paths.  
**Principle:** Resource files must not become duplicate research dumps or duplicate Rules/.ai state, and must keep sizes below 12,000 characters.  
**Phase:** 16.2B-2

---

## D-14: Workflow orchestration architecture

**Decision:** Workflows form the repeatable orchestration layer for the factory lifecycle.  
**Hierarchy:** Rules constrain behavior → Skills provide specialist expertise → Resources provide detailed progressive knowledge → Workflows orchestrate execution sequence.  
**Workflows created:** `01-discover` (`/discover`), `02-plan` (`/plan`), `03-build` (`/build`), `04-audit` (`/audit`), `05-preflight` (`/preflight`), `06-release` (`/release`).  
**Principles:** Workflows must define clear inputs, procedure, outputs, validation, failure handling, stop conditions, and explicit human approval gates. Workflows reference Rules and Skills without duplicating their content. Progressive resource loading is enforced.  
**Phase:** 16.2C

---

## D-15: Specialist subagent architecture

**Decision:** Five specialist subagents represent dedicated execution roles within the factory: `researcher`, `graphics-engineer`, `seo-specialist`, `performance-specialist`, `qa-engineer`.  
**Governance:** Each subagent operates under workspace Rules, activates specific Skills/Resources, produces structured handoff outputs, and stops at mandatory human approval gates.  
**Principles:** Subagents do not replace human judgment. They prepare, validate, and report. Human approval gates are always upstream of high-risk operations. Subagents must not fabricate business facts, bypass accessibility requirements, or silently convert FAILED to PASS.  
**Phase:** 16.2D

---

## D-16: Least-privilege MCP architecture

**Decision:** Four MCP capability categories are defined: GitHub MCP (read-only), Playwright MCP (browser automation for QA), Context7 (documentation resolution), Chrome DevTools MCP (runtime inspection).  
**Governance:** Each MCP operates with the minimum permissions required. No MCP overrides workspace Rules, Workflows, or Human Approval gates. External content retrieved via MCP is treated as untrusted input.  
**Status:** MCPs are CONFIGURED in architecture documentation. They are not yet CONNECTED or TESTED.  
**Permission matrix:** `researcher` (GitHub Read, Context7 Read only). `qa-engineer` (full Playwright and DevTools access). `graphics-engineer` (Chrome DevTools Read, Playwright Optional). No agent has write access to production infrastructure.  
**Phase:** 16.2D

---

## D-17: CSS-first design token architecture & brand neutrality

**Decision:** The factory's foundational design token system is built as a canonical CSS custom property layer in `src/styles/global.css`, bridged to Tailwind CSS v4 via `@theme`.  
**Architecture:** Primitives (raw OKLCH palette, fluid clamp scale steps, 4px/8px spacing grid) → Semantic tokens (role-based color/type/spacing/elevation/layout) → Tailwind v4 `@theme` integration.  
**Brand Neutrality:** Token names and values establish a premium business baseline without binding to any specific client brand identity (e.g. NexInvo, Ramajayam Lakshmi). Client brand customization occurs via token overrides at the semantic layer.  
**Accessibility & Performance:** Zero runtime JavaScript overhead. OKLCH palette ensures WCAG 2.2 AA contrast compliance. System font stack utilized without external font downloads. System-wide `@media (prefers-reduced-motion: reduce)` overrides zero out motion durations automatically.  
**Phase:** 16.3

---

## D-18: Static-first Component Registry architecture & zero-JS default

**Decision:** The factory's reusable component foundation is established under `src/components/` as a static-first, zero-runtime-JS Astro component registry.  
**Taxonomy:** 14 foundational components organized into 6 semantic directories (`primitives`, `typography`, `actions`, `surfaces`, `navigation`, `media`).  
**Composition & Contracts:** Every component exports a strict TypeScript `export interface Props`, maps directly to Phase 16.3 CSS custom property tokens, and avoids hardcoded values or client-specific branding.  
**Accessibility Defaults:** Components build in WCAG 2.2 AA accessibility defaults (semantic HTML elements, focus-visible outline rings, `SkipLink` landmark navigation, external link accessibility warnings, and decorative image `alt=""` / `aria-hidden` handling).  
**Zero-JS Constraint:** 100% static HTML/CSS generation at build time. No Astro islands or client directives introduced during foundation setup.  
**Catalog Reference:** Detailed contracts and usage rules documented in `.agents/skills/ui-system/resources/09-component-registry-catalog.md`.  
**Phase:** 16.4

---

## D-19: Astro Content Layer architecture & fact verification model

**Decision:** The factory's content foundation is built as an Astro 7 Content Layer API system in `src/content.config.ts`.  
**Tier 0 Default:** Tier 0 (Astro Content Layer with local JSON/Markdown collections) is established as the factory baseline. External headless CMS (TinaCMS/Sanity) is opt-in per project need.  
**Collections:** `business` (canonical business entity model: NAP, hours, geo, service area, trust signals), `services` (typed offerings model), `faqs`, and `testimonials`.  
**Fact Safety:** Every entity, service, and testimonial schema enforces an explicit `verificationStatus` field (`verified`, `provided-unverified`, `derived`, `missing`) to enforce Rule 07 and prevent AI fact fabrication.  
**Schema Reference:** Documented in `.agents/skills/project-discovery/resources/08-content-model-schema.md`.  
**Phase:** 16.5

---

## D-20: Page Shell, Layout Composition & Graphics Boundary Architecture

**Decision:** The factory's document shell and layout composition system is established under `src/layouts/` (`BaseLayout.astro`, `PageLayout.astro`) and `src/components/` (`navigation/Header.astro`, `navigation/Footer.astro`, `sections/*`, `graphics/GraphicBoundary.astro`).  
**Composition Hierarchy:** `BaseLayout` (HTML5 shell, landmark skip-link, head/script slots for future SEO & analytics engines) → `PageLayout` (site shell header & footer wrapping main landmark `#main-content`) → `Page Sections` (`HeroSection`, `AboutSection`, `ServicesSection`, `CTASection`) → `GraphicBoundary` (graphics slot & static fallback contract).  
**Zero-JS Default:** 100% static HTML/CSS build output (`0 KB` runtime JS). Mobile navigation implemented via CSS-first `<details>`/`<summary>` pattern.  
**Graphics Boundary:** `<GraphicBoundary />` wrapper component establishes the canvas slot `<slot name="canvas" />` and static fallback contract for Phase 16.7 Graphics Engine without installing Three.js or GSAP in Phase 16.6.  
**Phase:** 16.6

---

## D-21: Progressive Enhancement 3D Graphics Engine & Graphics Registry

**Decision:** The factory's 3D graphics architecture is established in `src/graphics/` (`registry.ts`, `types.ts`, `client/mountGraphic.ts`, `client/disposal.ts`, `scenes/HeroAbstractScene.ts`) and `src/components/graphics/GraphicBoundary.astro`.  
**Zero UI Framework Requirement:** Graphics initialization uses native Astro bundled `<script>` tags and browser `IntersectionObserver` viewport activation. React, R3F, and Astro `client:*` directives are NOT used.  
**Code-Splitting & Lazy Loading:** Three.js (`three`) and scene modules are code-split and loaded via dynamic `import('three')` ONLY when the graphic enters the viewport threshold. Pages without graphics ship zero graphics JS.  
**Fallback & Capability Protection:** WebGL 2 support is verified dynamically. If WebGL 2 is unsupported or `prefers-reduced-motion: reduce` is active, static image/SVG fallbacks remain intact and 3D scenes do NOT start.  
**Lifecycle & Offscreen Pausing:** When scrolled offscreen, animation loops pause via `cancelAnimationFrame` while preserving the scene instance. Upon component unmount/teardown, GPU resources (geometries, materials, textures, renderers) are explicitly disposed.  
**Dependencies:** `three` & `@types/three` approved. React, R3F, Drei, Lenis rejected. GSAP deferred.  
**Phase:** 16.7

---

## D-22: Automated SEO Engine, Canonical Strategy & JSON-LD Structured Data Graph

**Decision:** The factory's automated SEO engine is established in `src/seo/` (`types.ts`, `config.ts`, `generators/`) and `src/components/seo/SEOHead.astro`.  
**Content Layer Integration:** Consumes typed Astro Content Layer entries (`business`, `services`, `faqs`, `testimonials`) as its single source of truth. Fact verification labels (`verified`, `provided-unverified`, `derived`, `missing`) strictly govern property emission.  
**Canonical & Site URL Strategy:** Configured `site: process.env.PUBLIC_SITE_URL || 'http://localhost:4321'` and `trailingSlash: 'never'` in `astro.config.ts`. Deterministic canonical URLs generated via Astro's native `URL` API (`new URL(Astro.url.pathname, Astro.site).href`).  
**Structured Data Graph:** Emits type-safe JSON-LD graphs for `LocalBusiness` (emitted only when physical address is verified), `Organization` (fallback for enterprise/unverified address), `Service`, `FAQPage` (emitted only when visible Q&A content exists), and `BreadcrumbList`.  
**Sitemap & Crawl Control:** Adopted official `@astrojs/sitemap` integration for automatic route discovery and `noindex` page exclusion. Emitted dynamic `src/pages/robots.txt.ts` referencing actual sitemap URL.  
**Dependencies:** `@astrojs/sitemap` (`^3.7.3`) approved. `schema-dts` and `astro-seo` rejected.  
**Phase:** 16.8

---

## D-23: Accessibility & Security Quality Gates Architecture

**Decision:** Automated accessibility and security quality gates established in `src/components/security/` (`SecurityHeaders.astro`), `src/components/navigation/` (`SkipLink.astro`), and `src/styles/global.css`.  
**WCAG 2.2 Level AA Standard:** Enforced strict landmark skip links, focus visible rings (`--color-focus-ring`), and `prefers-reduced-motion: reduce` CSS & JS fallbacks.  
**Content Security Policy (CSP):** Emitted CSP `<meta>` tags supporting static assets and Three.js dynamic script chunk execution.  
**Phase:** 16.9

---

## D-24: Playwright Browser QA & Automated E2E Test Subsystem

**Decision:** The factory's E2E browser testing subsystem is established in `playwright.config.ts` and `tests/` (`fixtures/test-base.ts`, `e2e/smoke.spec.ts`, `e2e/seo.spec.ts`, `e2e/a11y.spec.ts`, `e2e/graphics.spec.ts`, `e2e/responsive.spec.ts`, `e2e/visual.spec.ts`).  
**Factory Scoped Tooling:** `@playwright/test` and `@axe-core/playwright` installed strictly as `devDependencies`. Zero test code or test runner dependencies leak into generated website production output (`dist/`).  
**Production Build Target:** Tests run against static production build previews (`npm run build` → `npx vite preview --port 4399`) via Playwright's `webServer` controller.  
**Test Pyramid:** P0 Smoke & SEO Engine contracts, P1 WCAG 2.2 AA Axe-core accessibility & keyboard navigation, P1 Graphics Engine progressive enhancement & WebGL fallback, P1 Responsive layout overflow (390px to 1440px viewports), P2 Minimal visual regression baseline snapshots.  
**Dependencies:** `@playwright/test` (`^1.62.1`) and `@axe-core/playwright` (`^4.13.0`) approved. `chrome-devtools-mcp`, `lighthouse`, React, GSAP rejected/deferred.  
**Phase:** 16.10

---

## D-25: Performance Engineering, Core Web Vitals Lab Gates & Lighthouse CI Subsystem

**Decision:** Automated performance auditing and Core Web Vitals lab gating established in `.lighthouserc.json` using `@lhci/cli`.  
**Factory Scoped Tooling:** `@lhci/cli` installed strictly as a factory `devDependency`. Zero Lighthouse CI or performance auditing code enters generated production output (`dist/`).  
**Production Build Target:** Audits target static production build previews (`npm run build` → `npx vite preview --port 4399`) via LHCI collection.  
**QA Subsystem Boundary:** Phase 16.11 exclusively gates lab performance (`categories:performance` ≥ 0.95, LCP ≤ 2.5s, CLS ≤ 0.10, TBT ≤ 200ms). SEO and Accessibility assertions are owned separately by Phase 16.8 and Phase 16.10 to prevent duplicate assertion failures.  
**Lab vs. Field Metric Model:** LCP, CLS, and TBT serve as lab metrics measured in LHCI runs. INP is documented as a real-user field/production target rather than falsely substituting lab TBT for INP.  
**Three.js Performance Contract:** Static HTML fallback renders first with zero initial JS dependencies. Three.js (`three`) dynamic import is controlled via `IntersectionObserver` on viewport entry, never blocking the initial critical rendering path.  
**Dependencies:** `@lhci/cli` (`^0.15.1`) approved as `devDependency`. Standalone `lighthouse` and `chrome-devtools-mcp` rejected.  
**Phase:** 16.11

---

## D-26: Cloudflare Pages CI/CD Deployment Pipeline Architecture

**Decision:** Automated deployment architecture established via GitHub Actions (`.github/workflows/ci.yml`) targeting Cloudflare Pages Direct Upload.  
**Architecture Model:** Pre-built static output deployment (`output: 'static'`). Cloudflare's native auto-building is bypassed in favor of a GitHub Actions pipeline that strictly owns the build, QA validation, and deployment lifecycle.  
**QA Subsystem Gates:** Deployment to production is strictly gated. The pipeline demands 0 TypeScript errors, 0 Biome lint errors, a successful Astro build, 100% Playwright E2E pass rate, and 100% Lighthouse CI assertions pass. Any failure aborts the deployment.  
**Environment URL Safety Guard:** The production build step injects `PUBLIC_SITE_URL` from GitHub configuration (`vars.PUBLIC_SITE_URL`). Without this, the Phase 16.8 safety guard intentionally crashes the build to prevent `http://localhost` URLs from reaching production SEO metadata.  
**Production Artifact Boundary:** The Wrangler Direct Upload step pushes *only* the `dist/` directory. Zero CI dependencies, node_modules, or testing frameworks enter the Cloudflare Edge.  
**Security Headers:** A static `public/_headers` file provides `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `X-Frame-Options: DENY`. Content-Security-Policy (CSP) remains in `<meta>` tags (Phase 16.9) to prevent edge headers from conflicting with inline JSON-LD and Three.js execution logic.  
**Dependencies:** Wrangler is invoked strictly as a CI utility via `npx wrangler@3`. Zero new runtime or devDependencies were added to `package.json`.  
**Phase:** 16.12

---

## D-27: Zero-Code Analytics & RUM Strategy

**Decision:** Analytics, traffic measurement, and Real User Monitoring (Core Web Vitals) are delegated entirely to **Cloudflare Web Analytics** running natively at the edge.  
**Architecture Model:** Zero-Code. No JavaScript analytics tracking snippets (including GA4, GTM, or Plausible) will be injected into the Astro repository.  
**Privacy & Consent:** Since Cloudflare Web Analytics operates without cookies or fingerprinting, the factory explicitly avoids the need for Cookie Banners or Consent Management Platforms (CMPs).  
**Performance Guarantee:** By pushing analytics to the CDN edge, the static `dist/` bundle remains 100% focused on UI rendering, guaranteeing that tracking cannot interfere with the `100/100` Lighthouse performance budget or the critical rendering path.  
**Dependencies:** None. Zero packages or external provider scripts added.  
**Phase:** 16.13












