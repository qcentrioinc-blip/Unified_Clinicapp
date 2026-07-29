import { test, expect, ROUTES, waitForAppReady } from './fixtures/test-fixtures';

test.describe('Visual regression smoke', () => {
  test('home screenshot', async ({ page }) => {
    await page.goto(ROUTES.home);
    await waitForAppReady(page);
    await expect(page).toHaveScreenshot('home.png', { fullPage: false, maxDiffPixelRatio: 0.05 });
  });

  test('pricing screenshot', async ({ page }) => {
    await page.goto(ROUTES.pricing);
    await waitForAppReady(page);
    await expect(page).toHaveScreenshot('pricing.png', { fullPage: false, maxDiffPixelRatio: 0.05 });
  });
});
