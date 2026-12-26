/*
1. What is the selectText() method? 
The selectText() method in Playwright is used to focus an element and select its 
entire text content programmatically. It is useful when we want to replace, copy or
remove selected text by simulating further user interactions.

Syntax
await locator.selectText();

Different examples
Example 1: Selecting existing text
await searchBox.fill("Laptop");

await searchBox.selectText();
Note: selectText() itself does not modify or remove the existing value.

Example 2: Replacing selected text
await searchBox.fill("Laptop");

await searchBox.selectText();

await searchBox.pressSequentially("Mobile");

await expect(searchBox).toHaveValue("Mobile");


Since Laptop is already selected, entering Mobile replaces the selected text 
instead of appending to it.

xample 3: Removing selected text
await searchBox.fill("Laptop");

await searchBox.selectText();

await searchBox.press("Backspace");

await expect(searchBox).toHaveValue("");


Alternatively, we can use:
await searchBox.clear();

Example 4: Selecting text using keyboard shortcuts
await searchBox.fill("Laptop");

await searchBox.press("Control+A");

await searchBox.press("Backspace");

await expect(searchBox).toHaveValue("");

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

test("Practising the selection of the text",async({page})=>
{
    await page.goto("https://www.amazon.in/");
    const searchBox = page.getByRole("searchbox",{name:"Search Amazon.in",exact:true});
    await searchBox.fill("Laptop");
    await searchBox.selectText();
    await searchBox.pressSequentially("Mobile",{
        delay:500
    });
    await expect(searchBox).toHaveValue('Mobile');
    await searchBox.selectText();
    await searchBox.press('Backspace');
    await expect(searchBox).toHaveValue('');
});