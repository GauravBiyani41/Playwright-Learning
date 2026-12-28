import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify visible and hidden element states", async ({ page }) => {

    await page.goto(
        "https://the-internet.herokuapp.com/dynamic_loading/1"
    );

    const startButton = page.getByRole("button", {
        name: "Start",
        exact: true
    });

    const successMessage = page.locator("#finish h4");

    // Element exists but is hidden
    await expect(successMessage).toBeAttached();

    await expect(successMessage).toBeHidden();

    await startButton.click();

    // Element becomes visible dynamically
    await expect(successMessage).toBeVisible({
        timeout: 10000
    });

    await expect(successMessage).toBeAttached();

    await expect(successMessage).toHaveText("Hello World!");

});