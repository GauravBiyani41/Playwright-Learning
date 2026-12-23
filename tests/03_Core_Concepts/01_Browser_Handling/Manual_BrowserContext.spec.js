import {test,chromium,expect} from '@playwright/test';
test("Creating context and pages manually", async()=>
{
    const browser = await chromium.launch(
        {
            headless : false
        }
    );
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://www.amazon.com/");
    await expect(page).toHaveTitle("Amazon.com. Spend less. Smile more.")
    await context.close();
    await browser.close();
})