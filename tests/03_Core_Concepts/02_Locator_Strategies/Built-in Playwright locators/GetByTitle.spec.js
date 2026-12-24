/*
Multiple examples
Example 1: Button with title
HTML:
<button title="Delete Product">Delete</button>

await page.getByTitle('Delete Product').click();

Example 2: Link with title
HTML:
<a href="/orders" title="View your orders">
    Orders
</a>


Playwright:
await page.getByTitle('View your orders').click();

Example 3: Image with title
HTML:
<img src="iphone.jpg"
     alt="Apple iPhone"
     title="View iPhone details">

await expect(
    page.getByTitle('View iPhone details')
).toBeVisible();

Example 4: Icon button without visible text
HTML:
<button title="Close Dialog">×</button>


Playwright:
await page.getByTitle('Close Dialog').click();

Exact matching and regular expressions
Partial matching
page.getByTitle('Delete');


Exact matching
page.getByTitle('Delete Product', {
    exact: true
});


Regular expression
page.getByTitle(/delete product/i);


 */

import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test('Verify navigation menu using getByTitle', async ({ page }) => {

    await page.goto('https://shop.qaautomationlabs.com/shop.php');

    const navigationButton = page.getByTitle('Toggle navigation', {
        exact: true
    });

    await expect(navigationButton).toBeVisible();

    await navigationButton.click();

    await expect(navigationButton)
        .toHaveAttribute('aria-expanded', 'true');

});