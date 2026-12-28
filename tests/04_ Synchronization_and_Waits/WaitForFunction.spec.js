import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify custom condition using waitForFunction", async ({ page }) => {

    await page.goto(
        "https://the-internet.herokuapp.com/dynamic_loading/2"
    );

    await page.getByRole("button", {
        name: "Start",
        exact: true
    }).click();

    await page.waitForFunction(() => {
        return document.querySelector("#finish h4")
            ?.textContent === "Hello World!";
    }, undefined, {
        polling: 500,
        timeout: 10000
    });

    await expect(page.locator("#finish h4"))
        .toHaveText("Hello World!");

});