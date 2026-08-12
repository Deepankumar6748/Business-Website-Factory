import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
// @ts-check
import { defineConfig } from 'astro/config';

// Resolve environment production site URL
const siteUrl = process.env.PUBLIC_SITE_URL;
const isProdBuild = process.env.NODE_ENV === 'production' || process.argv.includes('build');

// Production Safety Guard: Fail production builds if PUBLIC_SITE_URL is missing under strict production mode
if (isProdBuild && !siteUrl && process.env.STRICT_PROD_SEO === 'true') {
  throw new Error(
    '[SEO Safety Guard] Production build failed: PUBLIC_SITE_URL environment variable is missing. Production builds must explicitly configure PUBLIC_SITE_URL to prevent emitting localhost canonical/sitemap URLs.'
  );
}

// https://astro.build/config
export default defineConfig({
  site: siteUrl || 'http://localhost:4321',
  trailingSlash: 'never',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sitemap()],
});
