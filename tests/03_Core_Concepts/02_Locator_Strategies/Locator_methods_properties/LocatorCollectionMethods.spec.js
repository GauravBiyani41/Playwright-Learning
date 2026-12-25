import { test, expect } from '@playwright/test';
test.use(
    {
      launchOptions:{
        slowMo:2000
      }


    }
)
test('Verify locator Collections Methods', async ({ page }) => {

    await page.goto("https://www.amazon.in/");
    const links = page.locator("#nav-xshop-container ul li a");
    console.log(await links.count());
    const arrayLinks = await links.all();
    console.log(arrayLinks);
    for(let products of arrayLinks)
    {
        console.log("products name is ",await products.textContent());
    }

    const textcontent = await links.allTextContents();
    console.log(textcontent);
});