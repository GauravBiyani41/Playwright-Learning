import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify keyboard-based interactions", async ({ page }) => {

    await page.goto("https://www.amazon.in/");

    const searchBox = page.locator("#twotabsearchtextbox");
    await searchBox.pressSequentially("Laptop",{
        delay:500
    })
    await searchBox.press("Home");
    await searchBox.press("ArrowRight");
    await searchBox.press("ArrowRight");
    await searchBox.press("Delete");
    await searchBox.press("Backspace");
    await expect(searchBox).toHaveValue("Ltop");

    await searchBox.press("Control+A");
    await searchBox.press("Control+C");
    await searchBox.press("End");
    await searchBox.press("Control+V");
    await expect(searchBox).toHaveValue("LtopLtop");
    await searchBox.focus();
    await searchBox.clear();
    await page.keyboard.insertText("Laptop");
    await page.keyboard.press("Home");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Delete");
    await page.keyboard.press("Backspace");
    await expect(searchBox).toHaveValue("Ltop");
    await page.keyboard.press("Control+A");
    await page.keyboard.press("Control+C");
    await page.keyboard.press("End");
    await page.keyboard.press("Control+V");
    await expect(searchBox).toHaveValue("LtopLtop");

});