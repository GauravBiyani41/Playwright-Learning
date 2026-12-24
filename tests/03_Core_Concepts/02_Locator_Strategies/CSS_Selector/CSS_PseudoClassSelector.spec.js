import{test,expect} from '@playwright/test';
test.use({
    headless:false,
    launchOptions:
    {
        slowMo:2000
    }
})
test("Practising CSS Pseudo Class selectors",async({page})=>
{
await page.goto("https://www.amazon.in/");
const searchBox=page.locator('[aria-label="Search Amazon.in"]');
await searchBox.fill('Laptop');
await expect(searchBox).toHaveValue('Laptop');
await searchBox.press('Enter');
const brandCheckbox = page.locator('#brandsRefinements ul > span.a-declarative:nth-of-type(1)>span:nth-of-type(1)>li');
await brandCheckbox.click();

const productPrice = page.locator('.s-main-slot > :nth-child(2 of [role="listitem"]) a[aria-describedby="price-link"] > span.a-price');
await expect(productPrice).toBeVisible();

});