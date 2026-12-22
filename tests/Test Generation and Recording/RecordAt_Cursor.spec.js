import { test, expect } from '@playwright/test';

test('Practice Record at Cursor', async ({ page }) => {

    await page.goto('https://demo.playwright.dev/todomvc/');
  await page.goto('https://www.amazon.com/');
  await page.getByRole('searchbox', { name: 'Search Amazon' }).click();
  await page.getByRole('searchbox', { name: 'Search Amazon' }).fill('mobile');
  await page.getByRole('searchbox', { name: 'Search Amazon' }).press('Enter');
  await expect(page.getByRole('searchbox', { name: 'Search Amazon' })).toHaveValue('mobile');
  await page.getByRole('link', { name: 'Apple iPhone 14, 128GB,' }).click();
  await expect(page.locator('#title')).toContainText('Apple iPhone 14, 128GB, Midnight - Unlocked (Renewed)');
  await page.getByRole('button', { name: 'Go', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Go', exact: true })).toBeVisible();
});