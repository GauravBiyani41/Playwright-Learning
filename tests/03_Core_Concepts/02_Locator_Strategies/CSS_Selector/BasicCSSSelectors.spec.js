import{test,expect} from '@playwright/test';
test.use({
    headless:false,
    launchOptions:
    {
        slowMo:2000
    }
})
test("Practising basic CSS selectors",async({page})=>
{
await page.goto("https://www.amazon.in/");

const amazonLogo =page.locator("#nav-logo-sprites");
await amazonLogo.click();

const account = page.locator("#nav-link-accountList span.nav-line-2");
await account.hover();

const searchBox=page.locator('.nav-search-field input.nav-input.nav-progressive-attribute');
await searchBox.fill("Laptop");
await searchBox.press('Enter');

await expect(searchBox).toHaveValue("Laptop");
})