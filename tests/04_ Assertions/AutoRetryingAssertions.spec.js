import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify auto-retrying assertions", async ({ page }) => {

    await page.goto(
        "https://the-internet.herokuapp.com/dynamic_loading/1"
    );

    const startButton = page.getByRole("button", {
        name: "Start",
        exact: true
    });

    const successMessage = page.locator("#finish h4");

    // Validate initial state
    await expect(successMessage).toBeHidden();

    // Perform action
    await startButton.click();

    // Auto-retrying assertion
    await expect(successMessage).toBeVisible({
        timeout: 10000
    });

    // Validate expected text
    await expect(successMessage).toHaveText("Hello World!");

});