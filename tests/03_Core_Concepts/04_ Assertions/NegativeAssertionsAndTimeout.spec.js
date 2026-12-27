import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify negative assertions and assertion timeout", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/dynamic_loading/1");

    const startButton = page.getByRole("button", {
        name: "Start",
        exact: true
    });

    const successMessage = page.locator("#finish h4");

    const loadingSpinner = page.locator("#loading");

    // Negative assertion
    await expect(successMessage).not.toBeVisible();

    await startButton.click();

    // Wait until loading completes
    await expect(loadingSpinner).not.toBeVisible({
        timeout: 10000
    });

    // Positive assertion with customized timeout
    await expect(successMessage).toBeVisible({
        timeout: 10000
    });

    await expect(successMessage).toHaveText("Hello World!");

    // Negative text assertion
    await expect(successMessage).not.toHaveText("Error");

});