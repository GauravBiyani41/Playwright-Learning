import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify native single-select dropdown operations", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/dropdown");

    const dropdown = page.locator("select#dropdown");
    const selectByValue =await dropdown.selectOption(
        {
            value:"1"
        }
    )

    await expect(dropdown).toHaveValue("1");
    const selectByLabel = await dropdown.selectOption(
        {
            label:"Option 2"
        }
    )
    await expect(dropdown).toHaveValue("2");

    await dropdown.selectOption({
        index:1
    })
    await expect(dropdown).toHaveValue("1");
    console.log(await dropdown.inputValue());
});