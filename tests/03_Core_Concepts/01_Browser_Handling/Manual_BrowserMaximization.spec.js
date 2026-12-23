import {test,expect,chromium} from'@playwright/test';
test("Maximizing browser manually",async() =>
{
    const browser = await chromium.launch(
        {
            headless:false,
            args : ['--start-maximized'],
            slowMo : 1000
        }
    );
    const context = await browser.newContext(
        {
         viewport: null,
         deviceScaleFactor: undefined
        }
    );
    const page = await context.newPage();
   await page.goto("https://www.amazon.com/");
  await expect(page).toHaveTitle("Amazon.com. Spend less. Smile more.");
   //await page.pause();
   await context.close();
   await browser.close();
})