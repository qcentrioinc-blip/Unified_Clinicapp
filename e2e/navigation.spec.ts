import { test, expect, ROUTES, waitForAppReady } from './fixtures/test-fixtures';

test.describe('Navigation & Routing', () => {
  const pages = [
    { name: 'Home', path: ROUTES.home },
    { name: 'Physician', path: ROUTES.physician },
    { name: 'Admin', path: ROUTES.admin },
    { name: 'Nurse', path: ROUTES.nurse },
    { name: 'Receptionist', path: ROUTES.receptionist },
    { name: 'Insurance Coordinator', path: ROUTES.insuranceCoordinator },
    { name: 'Pricing', path: ROUTES.pricing },
    { name: 'Clinic App', path: ROUTES.clinicApp },
    { name: 'Contact Us', path: ROUTES.contactUs },
    { name: 'Marketplace', path: ROUTES.marketplace },
    { name: 'Platform', path: ROUTES.platform },
    { name: 'Built For — Long Term Care', path: ROUTES.builtForLongTerm },
    { name: 'Built For — Home Healthcare', path: ROUTES.builtForHomeHealth },
    { name: 'Built For — Clinics', path: ROUTES.builtForClinics },
  ];

  for (const route of pages) {
    test(`should load ${route.name}`, async ({ page }) => {
      const response = await page.goto(route.path);
      expect(response?.status()).toBeLessThan(400);
      await waitForAppReady(page);
      await expect(page.locator('#root')).toBeVisible();
    });
  }

  test('should redirect legacy EHR home to /', async ({ page }) => {
    await page.goto(ROUTES.legacyHome);
    await waitForAppReady(page);
    await expect(page).toHaveURL(/\/$/);
  });

  test('should redirect legacy physician path', async ({ page }) => {
    await page.goto(ROUTES.legacyPhysician);
    await waitForAppReady(page);
    await expect(page).toHaveURL(/\/physician$/);
  });

  test('should handle unknown routes by redirecting home', async ({ page }) => {
    await page.goto('/this-page-does-not-exist');
    await waitForAppReady(page);
    await expect(page).toHaveURL(/\/$/);
  });
});
