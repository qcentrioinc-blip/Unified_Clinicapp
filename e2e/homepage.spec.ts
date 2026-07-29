import { test, expect, ROUTES, waitForAppReady, getViewportCategory } from './fixtures/test-fixtures';

test.describe('Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(ROUTES.home);
    await waitForAppReady(page);
  });

  test('should load the homepage and display content', async ({ page }) => {
    await expect(page).toHaveTitle(/Unified Clinicapp/i);
    await expect(page.locator('#root')).toBeVisible();
  });

  test('should have correct meta tags for SEO', async ({ page }) => {
    const metaDescription = page.locator('meta[name="description"]');
    await expect(metaDescription).toHaveAttribute('content', /Unified Clinicapp|EHR/i);

    const viewport = page.locator('meta[name="viewport"]');
    await expect(viewport).toHaveAttribute('content', /width=device-width/);
  });

  test('should render without JavaScript errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.waitForTimeout(2000);

    const criticalErrors = errors.filter(
      (e) => !e.includes('React') && !e.includes('Warning') && !e.includes('ResizeObserver')
    );
    expect(criticalErrors).toHaveLength(0);
  });

  test('should be responsive — no horizontal overflow', async ({ page }) => {
    const viewportSize = page.viewportSize();
    if (!viewportSize) return;

    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    expect(bodyWidth).toBeLessThanOrEqual(viewportSize.width + 1);
  });

  test('should display navigation elements', async ({ page }) => {
    const category = getViewportCategory(page);
    if (category === 'mobile') {
      const mobileToggle = page.locator('[aria-label*="menu" i]').first();
      await expect(mobileToggle).toHaveCount(1);
    } else {
      const navArea = page.locator('nav').first();
      await expect(navArea).toBeVisible();
    }
  });
});
