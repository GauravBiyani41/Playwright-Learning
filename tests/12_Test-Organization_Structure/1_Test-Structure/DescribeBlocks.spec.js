import {test,expect} from "@playwright/test";

test.describe("Homepage Validation ", ()=>
{
    test("Verify homepage title", async({page}) =>
    { 
        await page.goto("https://the-internet.herokuapp.com/");
        await expect(page).toHaveTitle("The Internet");

    });
    
    test("Verify homepage heading", async({page})=>
    {

        await page.goto("https://the-internet.herokuapp.com/");
        await expect(page.locator("h1:nth-of-type(1)")).toHaveText("Welcome to the-internet");
    });
}
);