import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify locator-based assertions", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/dropdown");

    const heading = page.getByRole("heading", {
        name: "Dropdown List"
    });

    const dropdown = page.locator("#dropdown");

    const options = dropdown.locator("option");

    // Element state assertions
    await expect(dropdown).toBeAttached();
    await expect(dropdown).toBeVisible();
    await expect(dropdown).toBeEnabled();

    // Text-based assertions
    await expect(heading).toHaveText("Dropdown List");
    await expect(heading).toContainText("Dropdown");

    // Attribute-based assertions
    await expect(dropdown).toHaveAttribute("id", "dropdown");
    await expect(dropdown).toHaveId("dropdown");

    // Collection assertions
    await expect(options).toHaveCount(3);

    await expect(options).toHaveText([
        "Please select an option",
        "Option 1",
        "Option 2"
    ]);

    // Value-based assertion
    await dropdown.selectOption("2");

    await expect(dropdown).toHaveValue("2");

});