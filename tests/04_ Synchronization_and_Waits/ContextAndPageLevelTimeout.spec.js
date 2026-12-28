import { test, expect } from '@playwright/test';

test("Verify context and page-level timeouts", async ({ page, context }) => {

    // Context-level configuration
    context.setDefaultTimeout(10000);
    context.setDefaultNavigationTimeout(20000);

    // Page-level configuration
    page.setDefaultTimeout(5000);
    page.setDefaultNavigationTimeout(15000);

    await page.goto("https://www.amazon.in/");

    const searchBox = page.locator("#twotabsearchtextbox");

    await searchBox.fill("Laptop");

    await expect(searchBox).toHaveValue("Laptop");

});