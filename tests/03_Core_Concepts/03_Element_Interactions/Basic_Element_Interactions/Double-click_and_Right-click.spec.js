/*

Double-click — dblclick()
The dblclick() method in Playwright is used to simulate a double-click operation on 
a web element, similar to a user clicking the left mouse button twice in quick
 succession.

Playwright automatically performs the required actionability checks before 
executing the double-click operation.
Syntax
await locator.dblclick();

Example 1: Double-clicking a button
const button = page.getByRole('button', {
    name: 'Double Click Me'
});

await button.dblclick();


Example 2: Double-clicking a textbox
const searchBox = page.getByRole('searchbox', {
    name: 'Search Amazon.in'
});

await searchBox.fill('Laptop');

await searchBox.dblclick();


Double-clicking within a word in a textbox generally selects that word, 
depending on the click position and browser behaviour.

Alternative approach using clickCount
We can also perform a double-click using the click() method.
await button.click({
    clickCount: 2
});


However, dblclick() is generally preferred because it clearly communicates the 
intention of the action.

Right-click
Professional interview-ready definition
Right-click is a mouse interaction used to simulate clicking the right mouse 
button on a web element.

It is mainly used to open context menus or trigger application functionality 
associated with right-click events.

Playwright does not provide a separate locator method called rightClick(). 
Instead, we use the click() method with the button option.
Syntax
await locator.click({
    button: 'right'
});

Example
const element = page.locator('#context-menu');

await element.click({
    button: 'right'
});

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

test("Verify double-click and right-click interactions",async({page})=>
{
    await page.goto("https://demoqa.com/buttons");

    const doubleClickButton = page.getByRole('button',{
        name:'Double Click Me',
        exact:true
    })

    await doubleClickButton.dblclick();
    await expect(page.getByText("You have done a double click")).toBeVisible();

    const rightClickButton= page.getByRole("button",{
        name:'Right Click Me',
        exact:true
    })
    await rightClickButton.click(
        {
            button:'right',
            delay:1000,
            timeout:10000
        }
    );
    await expect(page.getByText('You have done a right click',{
        exact:true
    })).toBeVisible();
});