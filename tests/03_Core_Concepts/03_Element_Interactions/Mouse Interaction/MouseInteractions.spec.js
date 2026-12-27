import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify coordinate-based mouse interactions", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/");

    const heading = page.getByRole("heading",{
        name:"Welcome to the-internet"
    });
    // Retrieve element coordinates
    const coordinate = await heading.boundingBox();
    const x = coordinate.x+coordinate.width/2;
    const y =coordinate.y+coordinate.height/2;
    await page.mouse.move(x,y);
    await page.mouse.down();
    await page.mouse.up();
    //await page.mouse.wheel(0,400);

    const filterlocator = page.locator("#example-filter");
    const filterCoordinates = await filterlocator.boundingBox();
    const x1=filterCoordinates.x+filterCoordinates.width/2;
    const y1 =filterCoordinates.y+filterCoordinates.height/2;
    await page.mouse.move(x1,y1);
    await page.mouse.click(x1,y1);
    await page.mouse.dblclick(x1,y1);
    await page.mouse.click(x1,y1,{
        button:"right"
    })
   await expect(filterlocator).toBeFocused();
   await page.mouse.wheel(0, 400);
  await page.mouse.wheel(0, -400);
});