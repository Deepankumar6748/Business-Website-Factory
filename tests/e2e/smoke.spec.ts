import { expect, test } from '../fixtures/test-base';

test.describe('P0 Universal Smoke Contract', () => {
  test('homepage returns HTTP 200 and valid HTML5 landmarks', async ({
    page,
    consoleErrors,
    pageErrors,
  }) => {
    const response = await page.goto('/');

    // 1. HTTP Status 200
    expect(response?.status()).toBe(200);

    // 2. Document language attribute
    const htmlLang = await page.getAttribute('html', 'lang');
    expect(htmlLang).toBe('en');

    // 3. Accessibility Skip Link
    const skipLink = page.getByRole('link', { name: /skip to main content/i });
    await expect(skipLink).toBeAttached();

    // 4. HTML5 Landmark Structure
    const header = page.locator('header');
    await expect(header).toBeVisible();

    const main = page.locator('main#main-content');
    await expect(main).toBeVisible();

    const footer = page.locator('footer');
    await expect(footer).toBeVisible();

    // 5. Primary Conversion Hero CTA
    const primaryCta = page.locator('#hero a').first();
    await expect(primaryCta).toBeVisible();

    // 6. Zero Uncaught Console or Page Errors
    expect(consoleErrors).toHaveLength(0);
    expect(pageErrors).toHaveLength(0);
  });
});
