import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify persistent dialog event handling", async ({ page }) => {

    await page.goto(
        "https://testautomationpractice.blogspot.com/"
    );

    let dialogCount = 0;

    // Register a persistent event listener
    page.on("dialog", async dialog => {

        dialogCount++;

        console.log("Dialog type:", dialog.type());
        console.log("Dialog message:", dialog.message());

        await dialog.accept();

    });

    await page.getByRole("button", {
        name: "Simple Alert",
        exact: true
    }).click();

    await page.getByRole("button", {
        name: "Confirmation Alert",
        exact: true
    }).click();

    await page.getByRole("button", {
        name: "Prompt Alert",
        exact: true
    }).click();

    expect(dialogCount).toBe(3);

});