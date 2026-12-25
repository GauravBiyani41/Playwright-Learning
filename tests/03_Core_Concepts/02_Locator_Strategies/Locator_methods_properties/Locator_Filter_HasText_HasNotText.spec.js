import { test, expect } from '@playwright/test';
test.use(
    {
      launchOptions:{
        slowMo:2000
      }


    }
)
test('Verify locator filter HasText and HasNotText', async ({ page }) => {

 await page.goto("https://www.amazon.in/");
 const hasTextFilter = page.locator("#nav-xshop-container ul li")
                           .filter({hasText:'Mobiles'})
                           .locator('a');


  await hasTextFilter.hover();
  const hasNotTextFilters = page.locator("#nav-xshop-container ul li")
  .filter({hasNotText:'Mobiles'}).locator('a');
  console.log((await hasNotTextFilters.allTextContents()).length);
  
});