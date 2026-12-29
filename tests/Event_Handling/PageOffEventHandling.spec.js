import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify removal of dialog event listener", async ({ page }) => {

    await page.goto(
        "https://testautomationpractice.blogspot.com/"
    );

    const confirmationButton = page.getByRole("button", {
        name: "Confirmation Alert",
        exact: true
    });

    // Define accept handler
    const acceptHandler = async dialog => {

        await dialog.accept();

    };

    // Register accept handler
    page.on("dialog", acceptHandler);

    await confirmationButton.click();

    await expect(page.locator("#demo"))
        .toHaveText("You pressed OK!");

    // Remove accept handler
    page.off("dialog", acceptHandler);

    // Define dismiss handler
    const dismissHandler = async dialog => {

        await dialog.dismiss();

    };

    // Register dismiss handler
    page.on("dialog", dismissHandler);

    await confirmationButton.click();

    await expect(page.locator("#demo"))
        .toHaveText("You pressed Cancel!");

    // Remove dismiss handler
    page.off("dialog", dismissHandler);

});

/*
5. Understanding execution flow
1. Register acceptHandler using page.on().
2. Click the confirmation button and accept the dialog.
3. Remove acceptHandler using page.off().
4. Register dismissHandler using page.on().
5. Click the confirmation button and dismiss the dialog.
6. Remove dismissHandler. */