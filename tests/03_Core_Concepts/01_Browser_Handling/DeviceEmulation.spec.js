import {test,expect,devices} from'@playwright/test';

test.use(
    {
        headless:false,
        ...devices['Pixel 10'],
        launchOptions:{
        slowMo:1000
        }
    }
)

test("Verify Android mobile device emulation" ,async({page})=>
{
await page.goto("https://www.amazon.com/");
await page.goto("https://playwright.dev/");
console.log("viewport size of the device",page.viewportSize());

    await expect(page).toHaveTitle(/Playwright/);
     expect(page.viewportSize()).toEqual(
        devices['Pixel 10'].viewport
    );

})