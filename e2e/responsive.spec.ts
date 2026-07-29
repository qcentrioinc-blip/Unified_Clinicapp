import { test, expect, ROUTES, waitForAppReady } from './fixtures/test-fixtures';

test.describe('Responsive layout', () => {
  const routes = [ROUTES.home, ROUTES.physician, ROUTES.pricing, ROUTES.marketplace];

  for (const path of routes) {
    test(`no horizontal overflow on ${path}`, async ({ page }) => {
      await page.goto(path);
      await waitForAppReady(page);
      const viewportSize = page.viewportSize();
      if (!viewportSize) return;
      const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
      expect(bodyWidth).toBeLessThanOrEqual(viewportSize.width + 1);
    });
  }
});
