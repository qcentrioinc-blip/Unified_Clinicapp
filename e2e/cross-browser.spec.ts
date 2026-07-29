import { test, expect, ROUTES, waitForAppReady } from './fixtures/test-fixtures';

test.describe('Cross-browser smoke', () => {
  test('home loads', async ({ page }) => {
    await page.goto(ROUTES.home);
    await waitForAppReady(page);
    await expect(page).toHaveTitle(/Unified Clinicapp/i);
  });

  test('physician loads', async ({ page }) => {
    await page.goto(ROUTES.physician);
    await waitForAppReady(page);
    await expect(page.locator('#root')).toBeVisible();
  });

  test('marketplace loads', async ({ page }) => {
    await page.goto(ROUTES.marketplace);
    await waitForAppReady(page);
    await expect(page.locator('#root')).toBeVisible();
  });

  test('contact-us loads', async ({ page }) => {
    await page.goto(ROUTES.contactUs);
    await waitForAppReady(page);
    await expect(page.locator('#root')).toBeVisible();
  });
});
