import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify drag and drop using page.dragAndDrop method", async ({ page }) => {

    await page.goto( "https://the-internet.herokuapp.com/drag_and_drop");
    const source = page.locator("#column-a");
    const target = page.locator("#column-b");
      //Validating the state 
   await expect(source).toHaveText("A");
   await expect(target).toHaveText("B");

    await page.dragAndDrop("#column-a","#column-b");

    await expect(source).toHaveText("B");
   await expect(target).toHaveText("A");

});