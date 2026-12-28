import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify page navigation using waitForURL", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/");
    const dropdown = page.getByRole("link",{name:"Drag and Drop"});
    await dropdown.click();
    await page.waitForURL("**/drag_and_drop",{
     timeout:4000,
     waitUntil:"load"
    })

    await expect(page).toHaveURL(/drag_and_drop/);
});