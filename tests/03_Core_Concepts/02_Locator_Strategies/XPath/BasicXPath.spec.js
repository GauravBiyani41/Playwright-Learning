import {test} from '@playwright/test'
test.use(
    {
        headless:false,
        launchOptions:
        {
            slowMo:2000
        }
    }
)
test('Verifying the basic Xpath ',async({page}) =>{
await page.goto("https://www.amazon.in/");
const searchBox=page.locator("//input[@id='twotabsearchtextbox']");
await searchBox.fill("Laptop");
await searchBox.click();
})