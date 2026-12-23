import {test,expect} from '@playwright/test';
test("Automatic browser launching", async ({page})=>
{
    await page.goto("https://www.amazon.com/");
    await expect(page).toHaveTitle("Amazon.com. Spend less. Smile more.");

})