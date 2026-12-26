/*
1. What is Input Handling?
Professional interview-ready definition
Input handling refers to interacting with form elements to enter, modify, clear, 
retrieve and validate user input through automation scripts.

Playwright provides methods such as fill(), clear(), pressSequentially() and
inputValue() to handle input elements efficiently.

2. What is the fill() method?
Professional interview-ready definition
The fill() method in Playwright is used to enter or replace a value in an editable 
input element, such as a textbox, textarea or contenteditable element.

It focuses the element, replaces its existing content with the supplied value and 
triggers an input event.

Syntax
await locator.fill('value');


Example 1: Entering text
const searchBox = page.getByRole('searchbox', {
    name: 'Search Amazon.in'
});

await searchBox.fill('Laptop');


Example 2: Replacing existing text
await searchBox.fill('Laptop');

await searchBox.fill('Mobile');

await expect(searchBox).toHaveValue('Mobile');


Output: Mobile

The second fill() operation replaces the existing value rather than appending
to it.

3. What is the clear() method?
Professional interview-ready definition
The clear() method in Playwright is used to remove the existing content from an
editable input element.

It focuses the element, clears its content and triggers an input event.

Syntax
await locator.clear();

Example
await searchBox.fill('Laptop');

await searchBox.clear();

await expect(searchBox).toHaveValue('');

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

test("Verify input fill and clear operations ",async({page})=>
{
    await page.goto("https://www.amazon.in/");
    const searchBox = page.getByRole("searchbox",{name:"Search Amazon.in",exact:true});
    //const searchBox = page.locator("#twotabsearchtextbox");
    await searchBox.fill("Laptop");
    await expect(searchBox).toHaveValue("Laptop");

    await searchBox.fill("Mobile");
    await expect(searchBox).toHaveValue("Mobile");

    await searchBox.clear();
    await expect(searchBox).toHaveValue("");

    await searchBox.fill("Desktop");
    await expect(searchBox).toHaveValue('Desktop');

    await searchBox.fill('');
    await expect(searchBox).toHaveValue('');
});