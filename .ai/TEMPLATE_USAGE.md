# Master Template Usage Guide — Business Website Factory

**Document Path:** `.ai/TEMPLATE_USAGE.md`  
**Status:** Authoritative Master Reference  
**Scope:** Operating guidelines for human developers and AI coding agents reusing this factory template to generate new business landing pages.

---

## 1. What This Repository Is

This repository is a **reusable Business Website Factory master template**. It provides a production-grade engineering foundation built on Astro 7, Tailwind CSS v4, OKLCH design tokens, typed Content Layer JSON schemas, automated SEO generators, a Three.js progressive graphics engine, Playwright E2E QA, Lighthouse CI performance gates, and a Cloudflare Pages CI/CD deployment pipeline.

## 2. What It Is NOT

- It is **NOT** a single business website.
- It is **NOT** a monolithic CMS framework.
- It does **NOT** require pre-configured production Cloudflare credentials to remain a valid, healthy master template.

---

## 3. Factory Architecture

The factory enforces a strict, static-first contract:

```
Static HTML (Astro) → OKLCH CSS (Tailwind v4) → Selective JS → Three.js (WebGL 2 Boundary)
```

### Core Subsystems
1. **Typed Content Layer (`src/content/`, `src/content.config.ts`):** Decouples business facts from presentation using Zod schemas.
2. **Design Token Engine (`src/styles/global.css`):** OKLCH color, fluid typography, spacing, and elevation scale.
3. **Component Registry (`src/components/`):** 14 static-first Astro UI components across 9 domain directories.
4. **Automated SEO Engine (`src/seo/`, `src/components/seo/`):** Automated JSON-LD (`LocalBusiness`, `Service`, `FAQPage`, `Breadcrumbs`), canonical tags, OpenGraph, sitemaps, and `robots.txt.ts`.
5. **Progressive 3D Graphics Engine (`src/graphics/`):** Three.js dynamic loading via `GraphicBoundary.astro` and `IntersectionObserver`.
6. **QA & Quality Gates (`tests/`, `.lighthouserc.json`):** Playwright E2E and Lighthouse CI performance auditing.
7. **CI/CD Pipeline (`.github/workflows/ci.yml`):** GitHub Actions workflow deploying to Cloudflare Pages via Direct Upload (`npx wrangler@3`).
8. **Edge Analytics:** Zero client JS tracking. Cookieless traffic & Core Web Vitals measured via Cloudflare Edge Web Analytics.

---

## 4. Starting a New Client Project

To launch a new business website from this master template:

```
Factory Template
  ↓
1. Clone repository to new client folder
  ↓
2. Remove/replace template business content (`src/content/`)
  ↓
3. Customize brand tokens (`src/styles/global.css`)
  ↓
4. Assemble pages (`src/pages/index.astro`)
  ↓
5. Run local validation (`npm run check`, `npx biome check .`, `npm run build`)
  ↓
6. Provision client Cloudflare Pages project & GitHub Secrets
  ↓
7. Push to client `main` branch → Live Deployment
```

---

## 5. Content Replacement Guide

All business copy and facts are stored in JSON files under `src/content/`:

- **`src/content/business/entity.json`**: Update legal name, display name, tagline, description, phone, email, address, geo-coordinates, operating hours, and social profiles.
- **`src/content/services/`**: Add or modify JSON files representing individual service offerings.
- **`src/content/faqs/`**: Add customer FAQ items.
- **`src/content/testimonials/`**: Add customer reviews.

**Fact Verification Contract:**  
All content objects enforce a `verificationStatus` field (`verified` | `provided-unverified` | `derived` | `missing`). AI agents MUST NEVER hallucinate unverified business facts into client data.

---

## 6. Branding & Design Token Guide

Visual identity is controlled strictly via CSS Custom Properties in `src/styles/global.css`:

```css
:root {
  /* Override brand colors per client using OKLCH */
  --primitive-primary-500: oklch(52% 0.2 260); /* Primary brand color */
  --primitive-accent-500: oklch(72% 0.16 75);  /* Accent color */
}
```

UI components consume semantic tokens (`var(--color-primary)`, `var(--color-background)`), meaning client color themes change globally without editing component TSX/Astro source code.

---

## 7. Page Construction Guide

Pages are created in `src/pages/` using `PageLayout.astro` and static section components:

```astro
---
import PageLayout from '../layouts/PageLayout.astro';
import HeroSection from '../components/sections/HeroSection.astro';
import AboutSection from '../components/sections/AboutSection.astro';
import ServicesSection from '../components/sections/ServicesSection.astro';
import CTASection from '../components/sections/CTASection.astro';
import { getEntry, getCollection } from 'astro:content';

const business = (await getEntry('business', 'entity'))?.data;
const services = await getCollection('services');
---

<PageLayout title={business.displayName} description={business.description} business={business}>
  <HeroSection eyebrow="Welcome" title={business.tagline} description={business.description} />
  <AboutSection business={business} />
  <ServicesSection services={services} />
  <CTASection title="Contact Us Today" contactDirect={business.contact} />
</PageLayout>
```

---

## 8. SEO Guide

SEO is automated by `<SEOHead.astro>` in `BaseLayout.astro`.

### Automatically Emitted:
- Clean Canonical URL
- Meta Description & Title
- Robots directives (`index, follow, max-image-preview:large`)
- OpenGraph tags (`og:title`, `og:description`, `og:image`, `og:url`)
- Twitter/X Card tags (`summary_large_image`)
- Schema.org JSON-LD (`LocalBusiness`, `Service`, `FAQPage`, `BreadcrumbList`)
- Sitemaps (`sitemap-index.xml`) & `robots.txt`

### Production Safety Guard:
Production builds (`npm run build`) enforce `PUBLIC_SITE_URL`. If missing or set to `http://localhost`, the build fails closed to prevent localhost canonical links from leaking into production search indexes.

---

## 9. Accessibility Requirements (WCAG 2.2 AA)

Every generated site must preserve accessibility standards:
- All interactive elements must show visible focus rings (`:focus-visible`).
- Skip links must target `#main-content`.
- Icon components must include `aria-hidden="true"` or accessible labels.
- Color contrast between text and background must remain ≥ 4.5:1 (Light and Dark mode).
- All animations must respect `prefers-reduced-motion: reduce`.

---

## 10. Performance Requirements

The factory contract enforces strict lab budgets:
- **Lighthouse Performance Category:** ≥ 95 / 100
- **Largest Contentful Paint (LCP):** ≤ 2.5s
- **Cumulative Layout Shift (CLS):** ≤ 0.10
- **Total Blocking Time (TBT):** ≤ 200ms
- **Zero Runtime JS Framework Payload:** 0 KB React/Vue client runtime.

---

## 11. Three.js / 3D Graphics Guide

Dynamic 3D scenes are loaded as a progressive enhancement:
- Wrapped inside `<GraphicBoundary fallbackImage="/images/hero-fallback.webp">`.
- Three.js bundles are code-split into isolated chunks; pages without 3D graphics ship 0 bytes of Three.js.
- Execution activates strictly on `IntersectionObserver` viewport entry (`mountGraphic.ts`).
- Teardown logic (`disposal.ts`) disposes WebGL contexts, geometries, materials, and textures to prevent GPU memory leaks.
- Devices with `prefers-reduced-motion: reduce` or lacking WebGL2 automatically display the static fallback image.

---

## 12. Testing Before Delivery

Run the factory's built-in validation suite before deploying any client site:

```bash
# 1. Typecheck Astro & Zod Schemas
npm run check

# 2. Code Linting & Formatting
npx biome check .

# 3. Static Production Build Test
$env:PUBLIC_SITE_URL="https://example.com"; npm run build

# 4. Playwright E2E Browser QA
npm run test:e2e:all

# 5. Lighthouse CI Performance Gate
npm run lhci
```

---

## 13. Git Workflow & CI/CD Pipeline

```
Developer Local Commit → Push to main → GitHub Actions (.github/workflows/ci.yml)
                                            ↓
                                1. npm run check
                                2. npx biome check .
                                3. npm run build
                                4. Playwright E2E
                                5. Lighthouse CI
                                            ↓
                                 Pass Validation Gates
                                            ↓
                             Deploy dist/ to Cloudflare Pages
```

---

## 14. Cloudflare Production Setup

When provisioning Cloudflare Pages for a new client site:

1. Create a Cloudflare Pages project named `client-project-name` in Cloudflare Dashboard (Direct Upload mode).
2. Generate a Cloudflare API Token with `Cloudflare Pages:Edit` permissions.
3. Configure GitHub Repository Secrets & Variables:
   - Secret: `CLOUDFLARE_ACCOUNT_ID`
   - Secret: `CLOUDFLARE_API_TOKEN`
   - Variable: `CLOUDFLARE_PROJECT_NAME`
   - Variable: `PUBLIC_SITE_URL` (e.g. `https://clientdomain.com`)

---

## 15. Analytics Strategy

The factory adopts a **Zero-Code Edge Analytics Strategy**:
- Real User Monitoring (Core Web Vitals) and traffic analytics are handled 100% by Cloudflare Web Analytics at the CDN edge.
- **ZERO client tracking JavaScript** (GA4, GTM, Plausible) is injected into the repository.
- No cookie banners or CMP overlays are required.

---

## 16. Factory vs. Client Boundary

| Layer | Responsibility |
|---|---|
| **FACTORY ONLY** | Playwright tests, Lighthouse CI (`.lighthouserc.json`), Biome config, GitHub Actions workflows, `.agents/` AI agent rules/skills. |
| **CLIENT DATA** | `src/content/` JSON files, images, branding tokens in `src/styles/global.css`, page section composition in `src/pages/index.astro`. |
| **PRODUCTION OUTPUT** | Pure compiled static assets in `dist/` (`index.html`, `robots.txt`, `sitemap-index.xml`, `_headers`, CSS & WebGL chunks). |

---

## 17. Pre-Launch Checklist

Before handing over a deployed client site:
- [ ] Content verified against `src/content/business/entity.json`
- [ ] Brand colors configured in `src/styles/global.css`
- [ ] `npm run check` passes with 0 errors
- [ ] `npx biome check .` passes with 0 warnings
- [ ] `npm run build` succeeds cleanly
- [ ] `PUBLIC_SITE_URL` configured in GitHub Variables
- [ ] Cloudflare Pages project active and responding with HTTP 200
- [ ] HTTPS active and canonical URL pointing to custom domain
- [ ] `sitemap-index.xml` and `robots.txt` verified on live domain
- [ ] Cloudflare Web Analytics enabled in Cloudflare Dashboard

---

## 18. AI Agent Operating Rules

When an AI agent (e.g. Antigravity / Claude / Gemini) operates within a project derived from this template, the agent MUST:
1. Inspect authoritative sources (`src/content.config.ts`, `src/styles/global.css`) before creating code.
2. Never invent or hallucinate client business facts (`verificationStatus`).
3. Reuse existing components in `src/components/` rather than writing duplicate UI code.
4. Keep the static-first zero-JS payload intact. Never add React, Vue, or heavy npm client packages unless explicitly instructed.
5. Run `npm run check` and `npx biome check .` after making significant edits.
