import {test,expect} from'@playwright/test';
test.use(
    {
        headless:false,
        channel:'chrome',
    
    launchOptions:{
    slowMo:1000
    }
});
test("Launching Google Chrome browser",async({page})=>
{
    await page.goto("https://www.amazon.com/");
    await page.goto("https://example.com/");
    await page.goto("https://playwright.dev/");
    await page.goBack();
    await expect(page).toHaveTitle("Example Domain");

});