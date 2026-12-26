/*

What is meant by Focus?
Professional interview-ready definition
Focus is a state in which a web element becomes the active element and is ready 
to receive keyboard input or keyboard-related interactions.

For example, when a user clicks inside a textbox, the textbox receives focus,
 and the user can start entering text.

An element can receive focus through:
- Clicking on a focusable element.
- Pressing the Tab key.
- Programmatically using the focus() method.
- Other interactions such as fill().


2. What is the focus() method in Playwright?
Professional interview-ready definition
The focus() method is used to programmatically set keyboard focus on a focusable
 web element without performing a mouse click.

It is particularly useful for testing input fields, focus-related events, keyboard
navigation and accessibility behaviour.

Syntax
await locator.focus();

const searchBox = page.getByRole('searchbox', {
    name: 'Search Amazon.in'
});

await searchBox.focus();


The search box becomes the active element, provided it can receive focus.
How to validate whether the element is focused?

Playwright provides the toBeFocused() assertion.
await expect(searchBox).toBeFocused();

What is the blur() method?
Professional interview-ready definition
The blur() method is used to programmatically remove focus from a currently 
focused element.

It is particularly useful for testing validations or other functionality that is 
triggered when a user leaves an input field.

Syntax
await locator.blur();

Example
await searchBox.focus();

await expect(searchBox).toBeFocused();

await searchBox.blur();

await expect(searchBox).not.toBeFocused();

Difference between click() and focus()
This is an important interview follow-up question.
click()	                                           focus()
Simulates a mouse click	                         Programmatically sets focus
Can trigger mouse and click events	            Can trigger focus events
May trigger navigation or other actions	        Does not itself simulate a click
Performs normal click actionability checks      Does not perform the same click actionability checks
Can also focus a focusable element	            Specifically intended to set focus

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

test("Performing focus and Blur programmatically ",async({page})=>
{ 
    await page.goto("https://www.amazon.in/");
    const searchBox = page.getByRole("searchbox",{name:"Search Amazon.in"});
    await searchBox.focus();
    await searchBox.fill("Laptop");
    await expect(searchBox).toBeFocused();

    await searchBox.blur();
    await expect(searchBox).not.toBeFocused();
    await expect(searchBox).toHaveValue("Laptop");

});