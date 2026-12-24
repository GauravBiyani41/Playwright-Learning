import{test,expect} from '@playwright/test';
test.use({
    headless:false,
    launchOptions:
    {
        slowMo:2000
    }
})
test("Practising CSS combinator selectors",async({page})=>
{
await page.goto("https://www.amazon.in/");
const searchBox=page.locator('[aria-label="Search Amazon.in"]');
await searchBox.fill('Laptop');
await expect(searchBox).toHaveValue('Laptop');
await searchBox.press('Enter');
const brandCheckbox = page.locator('#brandsRefinements a[aria-label="Apply the filter HP to narrow results"] input + i');
await brandCheckbox.click();

});