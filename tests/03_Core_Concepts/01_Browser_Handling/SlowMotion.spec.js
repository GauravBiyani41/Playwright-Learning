import {test,expect} from'@playwright/test';
test.use({
    headless:false,
    launchOptions:{
        slowMo:1000
    }
});
test("Verify slow motion browser execution",async({page}) =>
{
await page.goto("https://www.amazon.com/");

    await page.goto('https://playwright.dev/');
    await page.goBack();
    await page.goForward();
    await page.reload();
   await expect(page).toHaveTitle(/Playwright/);
})