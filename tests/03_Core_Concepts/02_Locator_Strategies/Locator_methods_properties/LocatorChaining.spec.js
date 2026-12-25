
/*
With chaining
await page.locator('#product1')
          .getByRole('button', { name: 'Add to Cart' })
          .click();


✅ Only the Add to Cart button within product1 is targeted.
3. Different ways of Locator Chaining
Method 1: CSS with CSS
page.locator('#product1').locator('button');


Method 2: CSS with built-in locator
page.locator('#product1')
    .getByRole('button', { name: 'Add to Cart' });


Method 3: Built-in locator with built-in locator
page.getByTestId('product1')
    .getByRole('button', { name: 'Add to Cart' });


This assumes the product container has the corresponding data-testid="product1" 
attribute.
Method 4: CSS with relative XPath
page.locator('#product1').locator('xpath=.//button');


Here, .//button searches for descendant buttons within the current product
//  container.

*/
import { test, expect } from '@playwright/test';
test.use(
    {
      launchOptions:{
        slowMo:2000
      }


    }
)
test('Verify locator chaining', async ({ page }) => {

 await page.goto("https://www.amazon.in/");
 const productCategory = page.locator("#nav-xshop-container")
                              .locator("ul").locator("li:nth-of-type(1)").locator('a');

      productCategory.hover();
});