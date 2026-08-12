import { expect, test } from '../fixtures/test-base';

test.describe('P1 Graphics Engine & GraphicBoundary Contract', () => {
  test('static fallback is rendered before activation and GraphicBoundary exists', async ({
    page,
  }) => {
    await page.goto('/');

    const boundary = page.locator('[data-graphic-id]').first();
    await expect(boundary).toBeAttached();

    const fallback = boundary.locator('figure, img').first();
    await expect(fallback).toBeVisible();
  });

  test('scrolling graphic into viewport activates canvas when WebGL is supported', async ({
    page,
  }) => {
    await page.goto('/');

    const boundary = page.locator('[data-graphic-id]').first();
    await boundary.scrollIntoViewIfNeeded();

    // Give dynamic import('three') and IntersectionObserver up to 5s to mount canvas
    const canvas = boundary.locator('canvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });
  });

  test('prefers-reduced-motion preserves static fallback and prevents animated scene launch', async ({
    page,
  }) => {
    // Emulate prefers-reduced-motion: reduce
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');

    const boundary = page.locator('[data-graphic-id]').first();
    await boundary.scrollIntoViewIfNeeded();

    const fallback = boundary.locator('figure, img').first();
    await expect(fallback).toBeVisible();

    // Canvas should NOT be mounted under prefers-reduced-motion
    const canvas = boundary.locator('canvas');
    await expect(canvas).not.toBeVisible();
  });
});
