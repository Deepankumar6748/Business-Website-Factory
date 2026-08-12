import { expect, test } from '../fixtures/test-base';

test.describe('P2 Minimal Visual Regression Contract', () => {
  test('hero section static visual snapshot matches baseline', async ({ page }) => {
    test.skip(
      !!process.env.CI,
      'Cross-platform visual font snapshots vary between Windows and Linux runners'
    );
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');

    const hero = page.locator('section').first();
    await expect(hero).toBeVisible();

    // Verify snapshot with 2% pixel difference tolerance
    await expect(hero).toHaveScreenshot('hero-section-baseline.png', {
      maxDiffPixelRatio: 0.02,
    });
  });
});
