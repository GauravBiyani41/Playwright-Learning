import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify explicit wait using waitForSelector", async ({ page }) => {

    await page.goto(
        "https://the-internet.herokuapp.com/dynamic_loading/1"
    );

    const startButton = page.getByRole("button", {
        name: "Start",
        exact: true
    });

    await startButton.click();

    await page.waitForSelector("#loading",{
        state:"hidden",
        timeout:10000
    })
  
    await page.waitForSelector("#finish h4",{
        state:"visible",
        timeout:4000
    })
    await expect(page.locator("#finish h4"))
    .toHaveText("Hello World!");
});