import {test ,expect} from '@playwright/test'
test("Automatic browser context creation",async({context})=>
{
const page = await context.newPage();
await page.goto("https://www.amazon.com/");
await expect(page).toHaveTitle("Amazon.com. Spend less. Smile more.");
})