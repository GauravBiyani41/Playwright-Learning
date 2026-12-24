import{test,expect} from '@playwright/test';
test.use({
    headless:false,
    launchOptions:
    {
        slowMo:2000
    }
})
test("Practising CSS attribute selectors",async({page})=>
{
await page.goto("https://www.amazon.in/");
const searchBox=page.locator('[aria-label="Search Amazon.in"]');
await searchBox.fill('Laptop');
await expect(searchBox).toHaveValue('Laptop');
await searchBox.press('Enter');
const checkbox = page.locator("#deliveryRefinements .a-list-item a[aria-label='Apply the filter Get It by Tomorrow to narrow results'] i");
await checkbox.click();

});