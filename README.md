# Business Website Factory

A production-grade, AI-first engine for stamping out ultra-high-performance, accessible, and SEO-automated business landing pages built on **Astro 7**, **Tailwind CSS v4**, and **Cloudflare Pages**.

---

## ⚡ Core Highlights

- **Static-First & Zero-JS Default:** Pure HTML/CSS default output. Zero runtime JS frameworks.
- **Typed Content Layer:** Business copy, services, FAQs, and reviews are typed JSON schemas validated by Zod (`src/content.config.ts`).
- **Automated SEO Engine:** Emits automated Google-compliant JSON-LD (`LocalBusiness`, `Service`, `FAQPage`), canonical tags, OpenGraph metadata, XML sitemaps, and `robots.txt`.
- **Progressive 3D Graphics:** Three.js WebGL scenes loaded via dynamic code-splitting and `IntersectionObserver` viewports, falling back to static images for reduced motion or non-WebGL devices.
- **Strict Quality Gates:** Built-in Playwright E2E testing (A11y, SEO, Responsive, Smoke) and Lighthouse CI lab performance gates (Perf ≥ 95, LCP ≤ 2.5s).
- **Cloudflare CI/CD Pipeline:** Automated GitHub Actions pipeline (`.github/workflows/ci.yml`) using Wrangler Direct Upload.
- **Zero-Code Analytics:** Privacy-first Real User Monitoring (RUM) and Core Web Vitals via Cloudflare Edge Web Analytics without client JS payload.

---

## 🚀 How to Build a New Business Landing Page

To generate a new business landing page using this factory:

### Step 1: Clone & Install

```bash
git clone https://github.com/your-org/Business-Website-Factory.git my-business-site
cd my-business-site
npm install
```

### Step 2: Customize Business Content

Edit the JSON files in `src/content/`:
- `src/content/business/entity.json`: Business name, phone, email, address, operating hours, and social profiles.
- `src/content/services/`: Add or update JSON files for core service offerings.
- `src/content/faqs/`: Add or update customer FAQ items.
- `src/content/testimonials/`: Add verified customer reviews.

### Step 3: Customize Brand Theme

Modify OKLCH color design tokens in `src/styles/global.css`:

```css
:root {
  --color-brand-primary: oklch(0.48 0.22 260);
  --color-brand-accent: oklch(0.68 0.18 45);
  /* ... customize brand palette ... */
}
```

### Step 4: Assemble Page Layout

Arrange pre-built static section components in `src/pages/index.astro`:

```astro
<PageLayout title={business.displayName} description={business.description} business={business}>
  <HeroSection ... />
  <AboutSection business={business} />
  <ServicesSection services={servicesEntries} />
  <CTASection ... />
</PageLayout>
```

---

## 🛠️ CLI Workflow Commands

```bash
# Start local development server
npm run dev

# Typecheck TypeScript & Astro Content Layer
npm run check

# Biome code formatting & linting
npm run validate        # Check formatting & linting
npm run validate:fix    # Auto-fix formatting & linting

# Production Build (Requires PUBLIC_SITE_URL in production)
PUBLIC_SITE_URL="https://example.com" npm run build

# Preview Production Build locally (Port 4399)
npm run preview

# Run E2E QA Test Suite (Playwright)
npm run test:e2e:all

# Run Lighthouse CI Performance Audit
npm run lhci
```

---

## 🚢 Production Deployment

The project includes a ready-to-use GitHub Actions workflow (`.github/workflows/ci.yml`).

### Setup GitHub Repository:
1. Create a **Cloudflare Pages** project.
2. In your GitHub repository **Settings → Secrets & Variables → Actions**:
   - Add Secret: `CLOUDFLARE_ACCOUNT_ID`
   - Add Secret: `CLOUDFLARE_API_TOKEN` (Pages Edit permission)
   - Add Variable: `CLOUDFLARE_PROJECT_NAME`
   - Add Variable: `PUBLIC_SITE_URL` (e.g. `https://mybusiness.com`)
3. Push to `main`. The pipeline will automatically lint, typecheck, build, run Playwright tests, run Lighthouse CI audits, and deploy to Cloudflare Pages!

---

## 📁 Repository Structure

```
├── .agents/              # AI Agent skills, rules, workflows, and subagents
├── .ai/                  # Master architecture, decisions, and quality specifications
├── .github/workflows/    # CI/CD deployment pipeline (ci.yml)
├── public/               # Security headers (_headers) & static assets
├── src/
│   ├── components/       # 14 static-first Astro UI components
│   ├── content/          # Typed JSON content collections
│   ├── graphics/         # Three.js 3D WebGL engine & GPU teardown logic
│   ├── layouts/          # BaseLayout & PageLayout shell templates
│   ├── pages/            # Astro static page routes & robots.txt generator
│   ├── seo/              # JSON-LD generators & URL safety guards
│   └── styles/           # OKLCH design tokens (global.css)
├── tests/                # Automated Playwright E2E browser QA test suites
├── .lighthouserc.json    # Lighthouse CI lab performance rules
├── astro.config.ts       # Astro static output configuration
└── playwright.config.ts  # Playwright E2E runner configuration
```

---

## 📜 License

Private internal repository for business landing page production.
