/*
Multiple examples
Example 1: Verifying a company logo
HTML:
<img src="logo.png" alt="Company Logo">

await expect(page.getByAltText('Company Logo')).toBeVisible();

Example 2: Clicking a product image
HTML:
<a href="/products/iphone">
    <img src="iphone.jpg" alt="Apple iPhone 15">
</a>

await page.getByAltText('Apple iPhone 15').click();

Example 3: Image-based submit button
HTML:
<input type="image"
       src="submit.png"
       alt="Submit Form">
await page.getByAltText('Submit Form').click();

Partial, exact and regular expression matching
Suppose the available images have the following alternative texts:
- Apple iPhone 14
- Apple iPhone 15
- Apple iPhone 16
Partial matching
page.getByAltText('Apple iPhone');

It can match all three images.
Exact matching:
page.getByAltText('Apple iPhone 14',{
exact:true
});//It matches only the image with that exact alternative text.

Regular expression
page.getByAltText(/iphone 15/i);

*/
import{test,expect} from '@playwright/test';

test.use(
    {
        headless:false,
        launchOptions:
        {
            slowMo:2000
        }
    }
)

test("verify the alt text locator",async({page})=>
{
await page.goto("https://www.amazon.in/");
await expect(page.getByAltText('Earn up to ₹60 with diamonds')).toBeVisible();


})