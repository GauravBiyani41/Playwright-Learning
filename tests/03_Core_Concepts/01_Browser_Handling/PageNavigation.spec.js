import {test,expect} from '@playwright/test';
test("Verify page navigation methods",async({page}) =>
{
  await page.goto("https://www.amazon.com/");
  await page.goto("https://example.com/");
  await page.goBack();
  await expect(page).toHaveTitle("Amazon.com. Spend less. Smile more.");
  await page.goForward();
  await expect(page).toHaveTitle("Example Domain");
  await page.reload();
  await expect(page).toHaveTitle("Example Domain");

})