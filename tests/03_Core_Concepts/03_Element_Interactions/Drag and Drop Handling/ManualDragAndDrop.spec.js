import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify manual drag and drop using mouse coordinates", async ({ page }) => {

    await page.goto( "https://the-internet.herokuapp.com/drag_and_drop");
    const source = page.locator("#column-a");
    const target = page.locator("#column-b");
      //Validating the state 
   await expect(source).toHaveText("A");
   await expect(target).toHaveText("B");

   await source.hover();
   await page.mouse.down();
   await target.hover();
   await page.mouse.up();

    await expect(source).toHaveText("B");
   await expect(target).toHaveText("A");

});