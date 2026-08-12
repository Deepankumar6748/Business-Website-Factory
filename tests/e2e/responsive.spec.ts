import { expect, test } from '../fixtures/test-base';

const viewports = [
  { name: 'Mobile (390px)', width: 390, height: 844 },
  { name: 'Tablet (768px)', width: 768, height: 1024 },
  { name: 'Laptop (1024px)', width: 1024, height: 768 },
  { name: 'Desktop (1440px)', width: 1440, height: 900 },
];

test.describe('P1 Responsive Viewport & Layout Overflow Contract', () => {
  for (const vp of viewports) {
    test(`layout at ${vp.name} has zero horizontal overflow and visible landmarks`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/');

      // 1. Zero Horizontal Overflow Check
      const hasHorizontalOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });
      expect(hasHorizontalOverflow).toBe(false);

      // 2. Main Content Visibility
      const main = page.locator('main#main-content');
      await expect(main).toBeVisible();

      // 3. Header Visibility
      const header = page.locator('header');
      await expect(header).toBeVisible();

      // 4. Primary Hero Conversion CTA Accessibility
      const primaryCta = page.locator('#hero a').first();
      await expect(primaryCta).toBeVisible();
    });
  }
});
