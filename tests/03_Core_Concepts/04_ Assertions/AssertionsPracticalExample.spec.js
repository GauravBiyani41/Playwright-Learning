import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify basic assertions in Playwright", async ({ page }) => {

    await page.goto("https://www.amazon.in/");

    const searchBox = page.locator("#twotabsearchtextbox");

    // Validate visibility
    await expect(searchBox).toBeVisible();

    // Validate enabled state
    await expect(searchBox).toBeEnabled();

    // Validate editable state
    await expect(searchBox).toBeEditable();

    // Perform an action
    await searchBox.fill("Laptop");

    // Validate expected value
    await expect(searchBox).toHaveValue("Laptop");

    // Clear the textbox
    await searchBox.clear();

    // Validate empty value
    await expect(searchBox).toHaveValue("");

});