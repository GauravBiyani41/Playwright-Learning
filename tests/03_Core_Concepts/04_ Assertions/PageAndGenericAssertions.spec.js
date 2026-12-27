import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify page-based and generic assertions", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/dropdown");

    // Page-based assertions
    await expect(page).toHaveTitle("The Internet");

    await expect(page).toHaveURL(/dropdown/);

    const dropdown = page.locator("#dropdown");

    const options = dropdown.locator("option");

    // Retrieve JavaScript values
    const totalOptions = await options.count();

    const optionTexts = await options.allTextContents();

    // Generic assertions
    expect(totalOptions).toBe(3);

    expect(totalOptions).toBeGreaterThan(2);

    expect(optionTexts).toHaveLength(3);

    expect(optionTexts).toContain("Option 1");

    expect(optionTexts).toEqual([
        "Please select an option",
        "Option 1",
        "Option 2"
    ]);

    // Select and retrieve value
    await dropdown.selectOption("2");

    const selectedValue = await dropdown.inputValue();

    expect(selectedValue).toBe("2");

});