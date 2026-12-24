/*

Example 1: Identifying a paragraph
HTML:
<p>Order placed successfully</p>

await expect(page.getByText("Order placed successfully")).toBeVisible();

Example 2: Identifying a link
HTML:
<a href="/products">View Products</a>

await expect(page.getByText("View Products")).click();

Example 3: Identifying a heading
HTML:
<h1>Welcome to our website</h1>

await expect(
page.getByText("Welcome to our website")
).toBeVisible();


Example 4: Identifying a validation message
HTML:
<span class="error">Email address is required</span>

await expect(
page.text("Email address is required")
).toBeVisible();

Understanding partial and exact matching
Suppose the webpage contains the following elements:
Mobile
Mobile Accessories
Mobile Phones
Laptops

await expect(
page.getByText("Mobile",
{exact:true
})
).toBeVisible();


Using regular expressions
Case-insensitive matching
page.getByText(/mobile/i);
Matches text containing Mobile, mobile or MOBILE.

Exact text with case-insensitive matching
page.getByText(/^mobile$/i);

Difference between getByRole() and getByText():==>
getByRole()	getByText()
Identifies using accessibility role and optionally accessible name	Identifies using text content
More specific about the type of element	Does not require the type of element
Preferred for interactive elements	Particularly useful for non-interactive text
Commonly used for buttons, links and checkboxes	Commonly used for messages, paragraphs and displayed content
*/

import{test , expect} from "@playwright/test"
test.use(
    {
        headless:false,
        launchOptions:
        {
            slowMo:2000
        }
    }
)
test("Verify getByText locator",async({page})=>
{
await page.goto("https://www.amazon.in/");
const mobilesLink= page.getByText("Mobiles",{
    exact:true
})
await expect(mobilesLink).toBeVisible();
await mobilesLink.click();
})