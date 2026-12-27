import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify manual drag and drop using hover and mouse events", async ({ page }) => {

    await page.goto( "https://the-internet.herokuapp.com/drag_and_drop");
    const source = page.locator("#column-a");
    const target = page.locator("#column-b");
      //Validating the state 
   await expect(source).toHaveText("A");
   await expect(target).toHaveText("B");
   const sourceCoordinate = await source.boundingBox();
   const sourceX=sourceCoordinate.x + sourceCoordinate.width/2;
   const sourceY=sourceCoordinate.y +sourceCoordinate.height/2;

  const targetCoordinate = await target.boundingBox();
   const targetX=targetCoordinate.x + targetCoordinate.width/2;
   const targetY=targetCoordinate.y +targetCoordinate.height/2;

   await page.mouse.move(sourceX,sourceY);
   await page.mouse.down();
   await page.mouse.move(targetX,targetY);
   await page.mouse.up();

   await expect(source).toHaveText("B");
   await expect(target).toHaveText("A");

});