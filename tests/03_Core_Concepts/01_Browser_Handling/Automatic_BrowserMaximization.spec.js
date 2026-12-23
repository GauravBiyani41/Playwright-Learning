import {test,expect} from "@playwright/test";

test.use(
    {
        headless:false,
        viewport:null,
        launchOptions:
        {
            slowMo:1000,
            args:['--start-maximized']
        },
        deviceScaleFactor: [
    async ({}, use) => use(undefined),
    { scope: 'test' }
]
    }
);
test("Maximizing browser automatically",async ({page})=>
{
   await page.goto("https://example.com/");

    await expect(page).toHaveTitle("Example Domain");

})