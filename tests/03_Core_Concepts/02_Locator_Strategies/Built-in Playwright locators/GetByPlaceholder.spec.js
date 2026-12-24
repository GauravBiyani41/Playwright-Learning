/*
Multiple examples
Example 1: Username input
HTML:
<input type="text" placeholder="Enter username">
await page.getByPlaceholder('Enter username').fill('Gaurav');

Example 2: Password input
HTML:
<input type="password" placeholder="Enter password">


Playwright:
await page.getByPlaceholder('Enter password').fill('Test123');

Example 3: Search input
HTML:
<input type="search" placeholder="Search products">


Playwright:
const searchBox = page.getByPlaceholder('Search products');

await searchBox.fill('Mobile');

await searchBox.press('Enter');

Example 4: Text area
HTML:
<textarea placeholder="Enter your feedback"></textarea>


Playwright:
await page.getByPlaceholder('Enter your feedback')
    .fill('The application is working as expected.');


Partial matching
page.getByPlaceholder('Search');


Exact matching
page.getByPlaceholder('Search products', {
    exact: true
});


Regular expression
page.getByPlaceholder(/search products/i);

*/

import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test('Verify getByPlaceholder locator', async ({ page }) => {

    await page.goto('https://www.amazon.in/');

    const searchBox = page.getByPlaceholder('Search Amazon.in');

    await searchBox.fill('Laptop');

    await expect(searchBox).toHaveValue('Laptop');

    await searchBox.press('Enter');

});