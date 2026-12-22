import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.amazon.com/');
  await page.getByRole('searchbox', { name: 'Search Amazon' }).click();
  await page.getByRole('button', { name: 'Go', exact: true }).click();
  await page.getByRole('button', { name: 'Deliver to India' }).click();
  await page.getByRole('textbox', { name: 'or enter a US zip code' }).click();
  await page.getByRole('button', { name: 'Sign in to see your addresses' }).click();
  await page.getByRole('textbox', { name: 'Enter mobile number or email' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.locator('div').nth(5).click();
  await page.getByRole('button', { name: 'Continue' }).click();
});