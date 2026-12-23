import{test,expect} from '@playwright/test';

test("Verify page title and URL",async ({page}) =>
{
await page.goto("https://www.amazon.com/");
// Retrieve title
const title = await page.title();
console.log("Title of the opened web page",title);
await expect(page).toHaveTitle("Amazon.com. Spend less. Smile more.");
console.log("Title of the opened web page",title);
//Retrieving the URL 
const url = page.url();
console.log("URL of the page is ",url);
expect(page).toHaveURL("https://www.amazon.com/");
})