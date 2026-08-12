import { expect, test } from '../fixtures/test-base';

test.describe('P0 SEO Engine & Structured Data Contract', () => {
  test('homepage emits production-grade head metadata and canonical tag', async ({ page }) => {
    await page.goto('/');

    // 1. Title Tag
    const title = await page.title();
    expect(title).toBeTruthy();
    expect(title.length).toBeGreaterThan(5);

    // 2. Meta Description Tag
    const description = await page.getAttribute('meta[name="description"]', 'content');
    expect(description).toBeTruthy();
    expect(description?.length).toBeGreaterThan(10);

    // 3. Canonical Link Tag
    const canonical = await page.getAttribute('link[rel="canonical"]', 'href');
    expect(canonical).toBeTruthy();
    expect(canonical).toMatch(/^https?:\/\//); // Must be absolute URL

    // 4. Robots Directives Tag
    const robots = await page.getAttribute('meta[name="robots"]', 'content');
    expect(robots).toBeTruthy();
    expect(robots).not.toContain('noindex');

    // 5. Open Graph Tags
    const ogTitle = await page.getAttribute('meta[property="og:title"]', 'content');
    const ogDescription = await page.getAttribute('meta[property="og:description"]', 'content');
    const ogUrl = await page.getAttribute('meta[property="og:url"]', 'content');
    const ogImage = await page.getAttribute('meta[property="og:image"]', 'content');

    expect(ogTitle).toBeTruthy();
    expect(ogDescription).toBeTruthy();
    expect(ogUrl).toMatch(/^https?:\/\//);
    expect(ogImage).toMatch(/^https?:\/\//);

    // 6. Twitter Card Tags
    const twitterCard = await page.getAttribute('meta[name="twitter:card"]', 'content');
    expect(twitterCard).toBe('summary_large_image');
  });

  test('homepage emits valid JSON-LD structured data graph', async ({ page }) => {
    await page.goto('/');

    const jsonLdScript = page.locator('script[type="application/ld+json"]');
    await expect(jsonLdScript).toBeAttached();

    const jsonLdText = await jsonLdScript.textContent();
    expect(jsonLdText).toBeTruthy();

    // Parse JSON-LD safely
    const jsonLd = JSON.parse(jsonLdText || '{}');
    expect(jsonLd).toHaveProperty('@context', 'https://schema.org');

    // Validate LocalBusiness or Organization schema graph
    const mainEntity = Array.isArray(jsonLd['@graph']) ? jsonLd['@graph'][0] : jsonLd;
    expect(['LocalBusiness', 'Organization', 'GeneralContractor']).toContain(mainEntity['@type']);
    expect(mainEntity).toHaveProperty('name');
    expect(mainEntity).toHaveProperty('description');
  });

  test('/robots.txt route serves valid crawl instructions pointing to sitemap', async ({
    page,
  }) => {
    const response = await page.goto('/robots.txt');
    expect(response?.status()).toBe(200);

    const text = await page.innerText('body');
    expect(text).toContain('User-agent: *');
    expect(text).toContain('Allow: /');
    expect(text).toContain('Sitemap:');
    expect(text).toContain('sitemap-index.xml');
  });

  test('/sitemap-index.xml route serves valid XML sitemap', async ({ page }) => {
    const response = await page.goto('/sitemap-index.xml');
    expect(response?.status()).toBe(200);

    const content = await page.content();
    expect(content).toContain('sitemapindex');
  });
});
