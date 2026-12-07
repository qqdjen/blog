import { expect, test } from '@playwright/test';
import { AUTUMN_SEASON, SUMMER_SEASON } from '../seasons';

test('uses the current season even when an old selection was saved', async ({ page }) => {
  await page.clock.setFixedTime(new Date(AUTUMN_SEASON.date));
  await page.addInitScript(() => localStorage.setItem('site-theme', 'winter'));
  await page.goto('/');

  await expect(page.locator('html')).toHaveAttribute('data-palette', /^autumn-/);
  await expect(page.locator('#theme-picker')).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.getItem('site-theme'))).toBeNull();
});

test('keeps the light and dark toggle available', async ({ page }) => {
  await page.clock.setFixedTime(new Date(SUMMER_SEASON.date));
  await page.emulateMedia({ colorScheme: 'light' });
  await page.setViewportSize({ width: 375, height: 700 });
  await page.goto('/');

  await expect(page.locator('html')).toHaveAttribute('data-palette', 'summer-light');
  await page.locator('#theme-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('data-palette', 'summer-dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-palette', 'summer-dark');
});
