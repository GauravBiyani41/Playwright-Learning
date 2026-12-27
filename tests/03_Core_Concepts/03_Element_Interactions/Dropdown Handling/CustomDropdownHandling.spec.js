import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify custom dropdown selection", async ({ page }) => {

    await page.goto("https://demoqa.com/select-menu");

    const dropdown = page.locator("#selectOne");
    await dropdown.click();
    const locateMr=page.locator("//div[text()='Mr.']");
    await locateMr.click();
    await expect(dropdown).toContainText("Mr.",{
        useInnerText: true
    });
    await dropdown.click();
    const locateDr = page.locator("//div[text()='Dr.']")
      await expect(dropdown).toContainText("Dr.",{
        useInnerText:true
    });
});