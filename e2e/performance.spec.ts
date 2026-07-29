import { test, expect, ROUTES, waitForAppReady } from './fixtures/test-fixtures';

test.describe('Performance smoke', () => {
  const routes = [
    { name: 'Home', path: ROUTES.home },
    { name: 'Physician', path: ROUTES.physician },
    { name: 'Pricing', path: ROUTES.pricing },
    { name: 'Marketplace', path: ROUTES.marketplace },
  ];

  for (const route of routes) {
    test(`${route.name} loads under 15s`, async ({ page }) => {
      const start = Date.now();
      await page.goto(route.path, { waitUntil: 'domcontentloaded' });
      await waitForAppReady(page);
      expect(Date.now() - start).toBeLessThan(15000);
      await expect(page.locator('#root')).toBeVisible();
    });
  }
});
