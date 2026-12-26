/*
What is the click() method?
The click() method in Playwright is used to simulate a mouse click on a web 
element identified by a locator.

Before performing a normal click, Playwright automatically waits for the element 
to satisfy the required actionability checks, making the interaction more reliable.


Example 1: Clicking a button
const loginButton = page.getByRole('button', {
    name: 'Login'
});

await loginButton.click();


Example 2: Clicking an Amazon navigation link
await page.getByRole('link', {
    name: 'Mobiles',
    exact: true
}).click();

How does click() work internally?
Before performing a normal click, Playwright checks whether:
1. The locator resolves to a single element.
2. The element is visible.
3. The element is stable.
4. The element receives pointer events.
5. The element is enabled.
It also scrolls the element into view if necessary.

4. Different options supported by click()
Option	Purpose
button	    Specifies the mouse button
clickCount	Specifies the number of clicks
delay	    Time between mouse-down and mouse-up
position	Specifies the click coordinates within the element
modifiers	Performs the action with keyboard modifier keys
timeout	   Maximum time allowed for the click operation
force	   Bypasses certain actionability checks
trial	  Performs actionability checks without clicking

 */

import{test,expect} from "@playwright/test";

test.use(
    {
        headless:false,
        launchOptions:{
            slowMo:3000
        }
    }
);

test("Performing click operation ",async({page})=>
{
    await page.goto("https://www.amazon.in/");
    const searchBox = page.getByRole("searchbox",{name:"Search Amazon.in"});
    await searchBox.fill("Laptop");
    const searchClick= page.locator("#nav-search-submit-button");
    await searchClick.click();
    await page.goBack();
    const mobileNavigationClick = page.locator("#nav-xshop-container")
    .locator("ul").locator("li").nth(1).locator('a');
    /*const mobileNavigationClick = page.locator('#nav-xshop-container')
    .getByRole('link', {
        name: 'Mobiles',
        exact: true
    }); */
    await mobileNavigationClick.click(
        {
            delay:2000,
            timeout:4000
        }
    )
   await expect(page).toHaveURL(/mobile-phones/i);

});