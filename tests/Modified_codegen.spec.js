import { test, expect } from '@playwright/test';

test('Verify mobile search and product details', async ({ page }) => {

    const searchKeyword = 'mobile';
    const productName = 'Apple iPhone 14, 128GB,';

    await page.goto('https://www.amazon.com/');

    // Search for a mobile
    const searchBox = page.getByRole('searchbox', {
        name: 'Search Amazon'
    });

    await searchBox.fill(searchKeyword);

    await expect(searchBox).toHaveValue(searchKeyword);

    await searchBox.press('Enter');

    // Select the product
    await page.getByRole('link', {
        name: productName
    }).click();

    // Verify product details
    const productTitle = page.locator('#productTitle');

    await expect(productTitle).toBeVisible();

    await expect(productTitle).toContainText(productName);

});