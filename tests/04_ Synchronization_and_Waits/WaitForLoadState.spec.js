import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify different page loading states", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/", {
        waitUntil: "domcontentloaded"
    });

    await page.waitForLoadState("domcontentloaded");
    console.log("DOM content loaded");

    await page.waitForLoadState("load");
    console.log("Page load completed");

    await page.waitForLoadState("networkidle", {
        timeout: 15000
    });
    console.log("Network idle state reached");

    await expect(page.locator("h1")).toBeVisible();

});