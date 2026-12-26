/*

Retrieving attributes using getAttribute()

Consider the following HTML:
<input
    id="username"
    type="text"
    placeholder="Enter username"
    maxlength="20"
    required
>
const username = page.locator("#username");

console.log(await username.getAttribute("type"));

console.log(await username.getAttribute("placeholder"));

console.log(await username.getAttribute("maxlength"));

Output:
text
Enter username
20
Validating attributes using toHaveAttribute()
Instead of just retrieving the attribute, we can directly validate it using a 
Playwright assertion.

*/

import{test,expect} from "@playwright/test";

test.use(
    {
        headless:false,
        launchOptions:{
            slowMo:1000
        }
    }
);

test("Verify attriute validation",async({page})=>
{
    await page.goto("https://www.amazon.in/");
    const searchBox = page.getByRole("searchbox",{name:"Search Amazon.in",exact:true});
    console.log(await  searchBox.getAttribute("placeholder"));
    await expect(searchBox).toHaveAttribute("placeholder","Search Amazon.in");

});