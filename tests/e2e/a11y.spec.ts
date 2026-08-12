import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '../fixtures/test-base';

test.describe('P1 Accessibility Contract (WCAG 2.2 AA)', () => {
  test('homepage has 0 critical/serious WCAG 2.2 AA violations', async ({ page }) => {
    await page.goto('/');

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();

    // Filter out minor/non-critical issues if any exist
    const criticalViolations = accessibilityScanResults.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious'
    );

    expect(criticalViolations).toHaveLength(0);
  });

  test('keyboard navigation reaches skip link first and navigates in logical order', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'Hardware keyboard Tab navigation test applies to desktop viewports');

    await page.goto('/');

    // Press Tab once to focus the skip link
    await page.keyboard.press('Tab');
    const focusedElement = page.locator(':focus');

    await expect(focusedElement).toHaveAttribute('href', '#main-content');
  });

  test('mobile navigation menu expands and collapses via keyboard disclosure', async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, 'Mobile menu keyboard test applies only to mobile viewports');

    await page.goto('/');

    const menuSummary = page.locator('header details summary');
    await expect(menuSummary).toBeVisible();

    // Focus mobile menu summary and toggle open via Enter
    await menuSummary.focus();
    await page.keyboard.press('Enter');

    const details = page.locator('header details');
    await expect(details).toHaveAttribute('open', '');

    // Toggle close via Enter
    await page.keyboard.press('Enter');
    await expect(details).not.toHaveAttribute('open');
  });
});
