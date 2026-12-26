/*

What is the press() method?
Professional interview answer:

The press() method in Playwright is used to simulate pressing an individual
keyboard key or a combination of keys on an element. It is useful for performin
keyboard navigation, text selection, text modification, form submission and keyboard
shortcuts.

Syntax
await locator.press("KeyName");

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

test("Verify textbox keyboard navigation and editing",async({page})=>
{
    await page.goto("https://www.amazon.in/");
    const searchBox = page.getByRole("searchbox",{name:"Search Amazon.in",exact:true});
    await searchBox.fill("Laptop");
    await searchBox.press("Home");
    await searchBox.pressSequentially("HP ");
    await expect(searchBox).toHaveValue("HP Laptop");
    await searchBox.press("End");
    await searchBox.press("ArrowLeft");
    await searchBox.press("Delete");
    await expect(searchBox).toHaveValue("HP Lapto");

});