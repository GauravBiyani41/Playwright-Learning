/*

*/

import{test,expect} from '@playwright/test';

test.use(
    {
        headless:false,
        launchOptions:
        {
            slowMo:2000
        }
    }
)

test("Verifying Indexing and Dynamic Xpath ",async({page})=>
{
    await page.goto("https://www.amazon.in/");
const searchBox=page.locator("//input[@id='twotabsearchtextbox']");
await searchBox.fill("Laptop");
await searchBox.press('Enter');
const productPrice = page.locator("//div[@role='listitem'][last()-21]//span[@class='a-price']/child::span[1]");
await expect(productPrice).toBeVisible();

//Dynamic Xpath
const categoryName = 'Mobiles';

const category = page.locator(
    `//a[normalize-space(.)='${categoryName}']`
);

await category.click();

})