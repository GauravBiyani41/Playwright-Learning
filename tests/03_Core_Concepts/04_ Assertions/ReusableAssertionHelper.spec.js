import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

// Reusable assertion function
async function verifyTextbox(locator, expectedValue) {

    await expect(locator).toBeVisible();

    await expect(locator).toBeEnabled();

    await expect(locator).toBeEditable();

    await expect(locator).toHaveValue(expectedValue);

}

test("Verify reusable assertion helper", async ({ page }) => {

    await page.goto("https://www.amazon.in/");

    const searchBox = page.locator("#twotabsearchtextbox");

    await searchBox.fill("Laptop");

    await verifyTextbox(searchBox, "Laptop");

    await searchBox.clear();

    await verifyTextbox(searchBox, "");

});