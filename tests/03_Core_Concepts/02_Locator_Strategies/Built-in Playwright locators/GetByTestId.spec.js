/*
Multiple examples
Example 1: Input field
HTML:
<input type="text" data-testid="username-input">
await page.getByTestId('username-input').fill("Gaurav");

Example 2: Add to Cart button
HTML:
<button data-testid="add-to-cart">Add to Cart</button>
await page.getByTestId('add-to-cart').click();

Example 3: Success message
HTML:
<div data-testid="order-success">
    Order placed successfully
</div>

await expect(
    page.getByTestId('order-success')
).toHaveText('Order placed successfully');


Example 4: Product price
HTML:
<span data-testid="product-price">₹999</span>


Playwright:
await expect(
    page.getByTestId('product-price')
).toHaveText('₹999');


 */

import {test , expect} from '@playwright/test';

test.use(
    {
        headless:false,
        launchOptions:
        {
            slowMo:2000
        }
    }
)

test("Verify navigation using getByTestId",async({page})=>
{
    await page.goto("https://shop.qaautomationlabs.com/shop.php");
    const navigationButton= page.getByTestId("navbar-toggler");
    await expect(navigationButton).toBeVisible();
    await navigationButton.click(); 

})