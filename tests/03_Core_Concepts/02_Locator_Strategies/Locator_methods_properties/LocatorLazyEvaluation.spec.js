import { test, expect } from '@playwright/test';
test.use(
    {
      launchOptions:{
        slowMo:2000
      }


    }
)
test('Verify locator lazy evaluation', async ({ page }) => {

    // Create locator before navigating
    const searchBox = page.getByRole('searchbox', {
        name: 'Search Amazon.in'
    });

    await page.goto('https://www.amazon.in/');

    await searchBox.fill('Laptop');

    await expect(searchBox).toHaveValue('Laptop');
});