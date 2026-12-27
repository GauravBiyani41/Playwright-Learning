import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify auto-suggestion dropdown selection", async ({ page }) => {

    await page.goto("https://demoqa.com/auto-complete");
    const searchBox = page.locator("#autoCompleteMultipleContainer div");
    await searchBox.fill("Re");
    const suggestion = searchBox.getByText("Red",{
        exact:true
    });
    await expect(suggestion).toBeVisible();
    await suggestion.click();
    await expect(searchBox).toHaveValue("Red");
    await expect(suggestion).toHaveText("Red");


});