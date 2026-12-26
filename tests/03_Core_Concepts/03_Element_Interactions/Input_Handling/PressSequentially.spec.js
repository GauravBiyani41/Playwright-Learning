/*

1. What is the pressSequentially() method?
Professional interview answer:

The pressSequentially() method in Playwright is used to enter text into an element
character by character, simulating how a real user types using a keyboard.

It is particularly useful when an application depends on individual keyboard events, such as autocomplete suggestions, incremental search or keyboard-based input validation.
2. Syntax
await locator.pressSequentially('Text');


With a delay between characters:
await locator.pressSequentially('Text', {
    delay: 200
});


Here, delay: 200 specifies a delay of 200 milliseconds between key presses.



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

test("Verify pressSequentially operations ",async({page})=>
{
    await page.goto("https://www.amazon.in/");
    const searchBox = page.getByRole("searchbox",{name:"Search Amazon.in",exact:true});
    //const searchBox = page.locator("#twotabsearchtextbox");
    await searchBox.pressSequentially("Laptop",{
        delay:100
    })
   await expect(searchBox).toHaveValue('Laptop');
   //await searchBox.press(End);
    await searchBox.pressSequentially(" Mobile",{
        delay:100
    })
   await expect(searchBox).toHaveValue("Laptop Mobile")
  
    console.log("Entered text is ",await searchBox.inputValue());
   await searchBox.clear();
   await expect(searchBox).toHaveValue("");
});