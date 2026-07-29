import { test as base, expect, Page } from '@playwright/test';

export const BREAKPOINTS = {
  mobile: { maxWidth: 639 },
  tablet: { minWidth: 640, maxWidth: 1023 },
  desktop: { minWidth: 1024 },
} as const;

export const ROUTES = {
  home: '/',
  physician: '/physician',
  admin: '/admin',
  nurse: '/nurse',
  receptionist: '/receptionist',
  insuranceCoordinator: '/insurance-coordinator',
  pricing: '/pricing',
  clinicApp: '/clinic-app',
  contactUs: '/contact-us',
  marketplace: '/marketplace',
  platform: '/platform',
  builtForLongTerm: '/built-for/long-term-care',
  builtForHomeHealth: '/built-for/home-healthcare',
  builtForClinics: '/built-for/clinics-and-hospitals',
  legacyHome: '/industries/ehr-and-pms',
  legacyPhysician: '/industries/ehr-and-pms/physician',
} as const;

export function getViewportCategory(page: Page): 'mobile' | 'tablet' | 'desktop' {
  const vSize = page.viewportSize();
  if (!vSize) return 'desktop';
  if (vSize.width <= BREAKPOINTS.mobile.maxWidth) return 'mobile';
  if (vSize.width <= BREAKPOINTS.tablet.maxWidth) return 'tablet';
  return 'desktop';
}

export async function waitForAppReady(page: Page) {
  await page.waitForSelector('#root', { state: 'attached', timeout: 15000 });
  await page.waitForFunction(
    () => !document.querySelector('#root')?.textContent?.includes('Loading…'),
    { timeout: 20000 }
  ).catch(() => {});
}

export async function scrollToAndWait(page: Page, selector: string, opts?: { timeout?: number }) {
  const timeout = opts?.timeout ?? 10000;
  const el = page.locator(selector).first();
  await el.scrollIntoViewIfNeeded({ timeout });
  await expect(el).toBeVisible({ timeout });
}

export const test = base.extend({});
export { expect };
