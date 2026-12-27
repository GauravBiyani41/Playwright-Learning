import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify hard assertion behavior", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/dropdown");

    const dropdown = page.locator("#dropdown");

    await dropdown.selectOption("1");

    console.log("Before first assertion");

    // Passing assertion
    await expect(dropdown).toHaveValue("1");

    console.log("First assertion passed");

    // Intentionally failing assertion
    await expect(dropdown).toHaveValue("2");

    console.log("Second assertion completed");

    await dropdown.selectOption("2");

    console.log("Test execution completed");

});