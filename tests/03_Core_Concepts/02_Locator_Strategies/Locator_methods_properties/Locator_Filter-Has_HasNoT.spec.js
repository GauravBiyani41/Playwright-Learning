import { test, expect } from '@playwright/test';
test.use(
    {
      launchOptions:{
        slowMo:2000
      }


    }
)
test('Verify locator filter Has and HasNot', async ({ page }) => {

 await page.goto("https://www.amazon.in/");
 const hasTextFilter = page.locator("#nav-xshop-container ul li")
                           .filter({has: page.getByRole('link',{
                            name:'Mobiles',
                            exact:true
                           })})
                           


  await hasTextFilter.locator('a').hover();
  const hasNotTextFilters = page.locator("#nav-xshop-container ul li")
  .filter({hasNot: page.getByRole('link',{name:'Mobiles',exact:true})})
  
  console.log((await hasNotTextFilters.locator('a').allTextContents()).length);
  
});