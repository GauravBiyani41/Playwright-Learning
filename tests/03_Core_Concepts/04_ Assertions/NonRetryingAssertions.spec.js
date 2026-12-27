import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify non-retrying assertions", async ({ page }) => {

    await page.goto(
        "https://the-internet.herokuapp.com/dynamic_loading/1"
    );

    const startButton = page.getByRole("button", {
        name: "Start",
        exact: true
    });

    const successMessage = page.locator("#finish h4");

    await startButton.click();

    // Retrieve current visibility state
    const visibility = await successMessage.isVisible();

    console.log("Visibility:", visibility);

    // Non-retrying assertion
    expect(visibility).toBe(true);

});