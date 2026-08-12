# Master Factory Operating Manual — Business Website Factory

**Document Path:** `.ai/FACTORY_USAGE_GUIDE.md`  
**Status:** Authoritative Factory Operating Contract  
**Scope:** Operating guidelines for developers and AI agents using this repository to stamp out new business websites.

---

## A. What This Repository Is

This repository is a **reusable Business Website Factory master template**. It is an AI-first engineering framework designed to stamp out production-grade, ultra-high-performance business landing pages built on Astro 7, Tailwind CSS v4, OKLCH design tokens, typed Content Layer JSON schemas, automated SEO metadata, a Three.js WebGL graphics boundary, Playwright E2E QA, Lighthouse CI performance gates, and a Cloudflare Pages Direct Upload CI/CD deployment pipeline.

It is **NOT** a single business website and does **NOT** require pre-configured client Cloudflare credentials to remain a valid template.

---

## B. What Must NEVER Be Changed

When creating a new client website from this template, the following architectural invariants **MUST NEVER** be altered or redesigned:

1. **Static-First Default:** Astro `output: 'static'` mode. Pure HTML/CSS output with 0 KB runtime client JS frameworks (No React/Vue).
2. **Typed Content Model & Fact Protection:** All business facts in `src/content/` validated by Zod schemas enforcing `verificationStatus`.
3. **Automated SEO Engine:** `<SEOHead.astro>` tag generation, schema.org JSON-LD (`LocalBusiness`, `Service`, `FAQPage`, `Breadcrumbs`), dynamic `robots.txt.ts`, sitemaps, and `PUBLIC_SITE_URL` build safety guards.
4. **Zero-Code Edge Analytics:** CDN Edge Web Analytics via Cloudflare Pages. ZERO client JS tracking scripts (No GA4, No GTM, No Plausible, No cookie banners).
5. **Progressive 3D Graphics Teardown:** Three.js dynamic import via `GraphicBoundary.astro` activating on `IntersectionObserver` viewport entry, with mandatory WebGL, reduced-motion, and GPU disposal (`disposal.ts`) fallbacks.
6. **Quality Gates & CI/CD Pipeline:** Playwright E2E test suites (`tests/e2e/`), Lighthouse CI lab thresholds (`.lighthouserc.json`), and GitHub Actions Wrangler Direct Upload (`.github/workflows/ci.yml`).

---

## C. How To Start A New Client Project

Follow this exact sequence when starting a new client website:

```
1. Clone / Copy Factory Repository
       ↓
2. Rename project directory & Git repository
       ↓
3. Replace example business content (`src/content/business/entity.json`, `services/`, `faqs/`, `testimonials/`)
       ↓
4. Validate business facts (`verificationStatus`)
       ↓
5. Configure brand OKLCH tokens (`src/styles/global.css`)
       ↓
6. Assemble landing page sections (`src/pages/index.astro`)
       ↓
7. Run local validation (`npm run check`, `npx biome check .`, `npm run build`)
       ↓
8. Provision client Cloudflare Pages project & GitHub Secrets (`CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_PROJECT_NAME`, `PUBLIC_SITE_URL`)
       ↓
9. Push to client `main` branch → Live Automated Deployment
```

---

## D. Client Content Workflow

All client business copy and structural facts belong in JSON files under `src/content/`:

- **`src/content/business/entity.json`**: Business legal name, display name, tagline, description, phone, email, address, geo-coordinates, service area, operating hours, social profiles, and trust signals.
- **`src/content/services/*.json`**: Service offerings including title, tagline, description, category, icon, featured status, features list, and target audience.
- **`src/content/faqs/*.json`**: Customer Q&A items.
- **`src/content/testimonials/*.json`**: Verified customer reviews and ratings.

### Fact Protection Standard (`verificationStatus`):
Every content item requires a `verificationStatus` field:
- `verified`: Confirmed by client / primary source.
- `provided-unverified`: Supplied by client, pending audit.
- `derived`: Inferred from domain context.
- `missing`: Unknown / required before release.

**AI Agent Rule:** AI agents MUST NEVER hallucinate unverified business facts into client data.

---

## E. Design Customization Guide

Customize visual identity strictly via CSS Custom Properties in `src/styles/global.css`:

```css
:root {
  /* Override client OKLCH brand palette */
  --primitive-primary-500: oklch(52% 0.2 260); /* Primary brand color */
  --primitive-accent-500: oklch(72% 0.16 75);  /* Accent color */
}
```

Components consume semantic tokens (`var(--color-primary)`, `var(--color-background)`), allowing the client's theme to change globally without modifying Astro UI components.

---

## F. Page Creation Workflow

Create static routes under `src/pages/` using `PageLayout.astro` and pre-built components:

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
  <CTASection title="Get In Touch" contactDirect={business.contact} />
</PageLayout>
```

---

## G. Testing Workflow

Run the factory's built-in validation suite before launching any client site:

```bash
# 1. Typecheck Astro & Zod Schemas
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

---

## H. Production Deployment Workflow

1. Create a **Cloudflare Pages** project (`client-project-name`) in the Cloudflare Dashboard (Direct Upload mode).
2. Generate a Cloudflare API Token with `Cloudflare Pages:Edit` permissions.
3. Configure GitHub Repository Secrets & Variables:
   - Secret: `CLOUDFLARE_ACCOUNT_ID`
   - Secret: `CLOUDFLARE_API_TOKEN`
   - Variable: `CLOUDFLARE_PROJECT_NAME`
   - Variable: `PUBLIC_SITE_URL` (e.g. `https://clientdomain.com`)
4. Push to `main`. The `.github/workflows/ci.yml` pipeline will automatically lint, typecheck, build, run Playwright E2E, execute LHCI audits, and deploy `dist/` directly to Cloudflare Pages.

---

## I. Analytics Strategy

- **Strategy:** Zero-Code Edge Analytics (Decision `D-27`).
- Traffic and Core Web Vitals (Real User Monitoring) are measured 100% at the CDN Edge via Cloudflare Web Analytics.
- **ZERO client-side tracking JavaScript** (GA4, GTM, Plausible, web-vitals) is injected into the repository.
- Cookie banners and CMP overlays are unnecessary and prohibited by default.

---

## J. AI Agent Operating Rules

When an AI coding agent operates inside a project derived from this factory, the agent MUST:
1. Inspect `src/content.config.ts` and `src/styles/global.css` before writing code.
2. Respect `verificationStatus` — never invent fake client phone numbers, addresses, or certifications.
3. Reuse existing UI components in `src/components/` rather than reinventing UI code.
4. Keep the zero-JS payload intact. Never add React, Vue, or heavy npm client packages.
5. Run `npm run check` and `npx biome check .` after making meaningful changes.

---

## K. Redundancy Prevention Rules

Future developers and AI agents MUST NOT:
- Install GA4, GTM, Plausible, Fathom, or `web-vitals` packages.
- Install Wrangler into `package.json` (invoked via `npx wrangler@3` in CI).
- Add runtime server frameworks, databases, or CMS integrations.
- Rewrite the SEO engine, accessibility system, Playwright tests, or Lighthouse CI gates.
- Create client-side tracking JavaScript abstractions.

---

## L. Factory Lifecycle

```
FACTORY TEMPLATE
       ↓
CLIENT COPY / REPOSITORY
       ↓
CONTENT & BRAND CONFIGURATION
       ↓
PAGE COMPOSITION
       ↓
AUTOMATED QA & CI GATES
       ↓
CLOUDFLARE PAGES DIRECT UPLOAD
       ↓
LIVE PRODUCTION SITE
```
