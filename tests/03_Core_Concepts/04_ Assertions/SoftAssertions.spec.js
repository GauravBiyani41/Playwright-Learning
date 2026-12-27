import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify soft assertion behavior", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/dropdown");
    const dropdown = page.locator("#dropdown");
    await dropdown.selectOption("1");
    console.log("Before first assertion");
    await expect.soft(dropdown).toHaveValue("1");

    console.log("First assertion passed");

    await expect.soft(dropdown).toHaveValue("2");

    console.log("Second assertion completed");

    await dropdown.selectOption("2");
    await expect.soft(dropdown).toHaveValue("2");
    console.log("Third assertion got executed");
    console.log("Test execution completed");


});