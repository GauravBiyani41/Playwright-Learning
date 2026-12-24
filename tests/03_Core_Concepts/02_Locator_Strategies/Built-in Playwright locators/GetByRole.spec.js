/* 
Examples for GetByRole :==>
Example 1: Identifying a button
HTML:
<button>Login</button>
await page.getByRole('button',{name:'Login'}).click();

Example 2: Identifying a textbox
HTML:
<label for="username">Username</label>
<input id="username" type="text">

await page.getByRole('textbox',{name:'Username'}).fill("Gaurav");

Example 3: Identifying a checkbox
HTML:
<label>
    <input type="checkbox">
    Remember me
</label>

await page.getByRole('checkbox',{name:'Remember me'}).check();

Example 4: Identifying a link
HTML:
<a href="/products">View Products</a>

await page.getByRole('link',{name:'View Products'}).click();

Example 5: Identifying a heading
HTML:
<h1>Welcome to Amazon</h1>

await expect(page.getByRole('heading',{
name:'Welcome to Amazon'
})).toBeVisible();

Understanding exact: true
Suppose a webpage contains three buttons:
Login
Login with Google
Login with Microsoft

IF we write like 
page.getByRole('button',{
name:'Login'
});
It can match all three buttons because string-based accessible name matching is 
normally case-insensitive and supports substring matching.

If we perform a click() on this locator while all three match, Playwright throws
a strict mode violation.
To match only the Login button:

await page.getByRole('button', {
    name: 'Login',
    exact: true //this is been added to avoid incorrect matching here 
}).click();

Using regular expressions with getByRole() :

page.getByRole('button', {
    name: /login/i
});


- /login/ matches names containing login.
- i makes the regular expression case-insensitive.

To match only the complete name:

page.getByRole('button', {
    name: /^login$/i
});


- ^ represents the beginning of the string.
- $ represents the end of the string.
- i ignores case differences.

*/

import{test,expect} from '@playwright/test'
test.use(
    {
        headless:false,
        launchOptions :
        {
            slowMo:2000
        }
    }
)
test("Verify getByRole locator",async({page})=>
{
await page.goto("https://www.amazon.in/");

const searchbox = page.getByRole('searchbox',{name:'Search Amazon.in'});
await searchbox.fill("Mobile");
await expect(searchbox).toHaveValue("Mobile");
await searchbox.press('Enter');
});

/*
Advantages of getByRole()
- Makes automation scripts easier to understand.
- Identifies elements based on user-facing characteristics.
- Reduces dependency on particular CSS classes and IDs.
- Supports Playwright's auto-waiting behavior.
- often remains reliable when the DOM structure changes but roles and accessible 
names remain unchanged.
*/