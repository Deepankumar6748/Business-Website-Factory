# Business Website Factory — Technical Architecture Reference

## 1. Architectural Philosophy

**Static-First. Zero-JS Default. Progressive Enhancement.**

The factory prioritizes raw speed, security, and accessibility. JavaScript is treated as an opt-in progressive enhancement for 3D visual boundaries, never blocking the initial critical rendering path.

```
HTML (Static Astro) → CSS (OKLCH Design Tokens) → Selective JS → Three.js (WebGL2 Boundary)
```

## 2. Technology Stack

| Layer | Technology | Operational Contract |
|---|---|---|
| **Framework** | Astro 7.x | Static HTML output (`output: 'static'`) |
| **Styling** | Tailwind CSS v4 + OKLCH Tokens | Native `@tailwindcss/vite`, zero runtime CSS |
| **Language** | TypeScript (Strict) | Strict typing across components & schemas |
| **Code Quality** | Biome 1.9 | Formatting & linting without ESLint/Prettier bloat |
| **Content Model** | Astro Content Layer API + Zod | `src/content.config.ts` typed collections |
| **3D Engine** | Three.js (WebGL 2) | Dynamic import via `GraphicBoundary.astro` |
| **SEO Engine** | Custom Generators + `@astrojs/sitemap` | Automated JSON-LD, sitemap, canonicals, robots |
| **Browser QA** | Playwright Test + Axe-Core | E2E smoke, SEO, A11y, graphics, responsive matrix |
| **Performance CI**| Lighthouse CI (`@lhci/cli`) | Hard lab gates (Perf ≥95, LCP ≤2.5s, TBT ≤200ms) |
| **Deployment** | Cloudflare Pages Direct Upload | GitHub Actions workflow (`.github/workflows/ci.yml`) |
| **Analytics** | Cloudflare Edge Web Analytics | Zero client JS, cookieless edge measurement |

## 3. Directory Structure

```
Business-Website-Factory/
├── .agents/              # AI Agent workspace configuration (Rules, Skills, Workflows)
├── .ai/                  # Compressed architecture reference (ARCHITECTURE, DECISIONS, QUALITY)
├── .github/workflows/    # CI/CD pipeline (ci.yml)
├── public/               # Static assets & security edge headers (_headers)
├── src/
│   ├── components/       # 14 static-first Astro UI components across 9 domains
│   ├── content/          # Typed JSON business content collections
│   ├── graphics/         # Three.js dynamic scenes, mounting logic & GPU disposal
│   ├── layouts/          # BaseLayout & PageLayout shell containers
│   ├── pages/            # Astro static routes (index.astro, robots.txt.ts)
│   ├── seo/              # JSON-LD generators & URL safety guard
│   ├── styles/           # OKLCH design tokens (global.css)
│   └── content.config.ts # Astro Content Layer Zod schema definitions
├── tests/                # Playwright E2E test suites & custom test fixtures
├── .lighthouserc.json    # Lighthouse CI lab performance rules
├── astro.config.ts       # Astro static configuration
├── biome.json            # Code formatting and linting rules
└── playwright.config.ts  # Playwright test runner configuration
```

## 4. Subsystem Contracts

### A. Typed Content Layer (`src/content.config.ts`)
Business information is decoupled from presentation. All copy, services, reviews, and address details are stored in structured JSON files under `src/content/` and validated at build time against Zod schemas.

### B. SEO & Safety Guard (`src/seo/`)
- `config.ts` enforces `PUBLIC_SITE_URL` during production builds. If missing during production, the build fails closed rather than emitting `http://localhost` canonicals or sitemaps.
- Automated JSON-LD structured data graph emitted for `LocalBusiness`, `Service`, `FAQPage`, and `BreadcrumbList`.

### C. 3D Graphics Engine (`src/graphics/`)
- Three.js is dynamic code-split into an isolated chunk.
- `GraphicBoundary.astro` activates Three.js canvas strictly via `IntersectionObserver` when entering viewport.
- Respects `prefers-reduced-motion: reduce` and non-WebGL environments by rendering clean static image fallbacks.
- Full WebGL context, geometry, and material disposal on teardown (`disposal.ts`).

### D. Quality Gates & Testing (`tests/`, `.lighthouserc.json`)
- Playwright tests run against static build previews (`port 4399`).
- Accessibility tested using `@axe-core/playwright` for WCAG 2.2 AA compliance.
- Lighthouse CI gates require: Performance ≥95, LCP ≤2.5s, CLS ≤0.10, TBT ≤200ms.

### E. Deployment (`.github/workflows/ci.yml`)
- Single unified workflow for pull requests and pushes to `main`.
- Validates types, formatting, static build, Playwright E2E, and Lighthouse CI before deployment.
- Deploys purely `dist/` to Cloudflare Pages via Direct Upload (`npx wrangler@3`).
