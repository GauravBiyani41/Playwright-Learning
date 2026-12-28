import { test, expect } from '@playwright/test';

test("Verify test-level timeout configuration", async ({ page }) => {

    test.setTimeout(60000);

    await page.goto(
        "https://the-internet.herokuapp.com/dynamic_loading/1"
    );

    await page.getByRole("button", {
        name: "Start"
    }).click();

    await expect(page.locator("#finish"))
        .toBeVisible({ timeout: 10000 });

});