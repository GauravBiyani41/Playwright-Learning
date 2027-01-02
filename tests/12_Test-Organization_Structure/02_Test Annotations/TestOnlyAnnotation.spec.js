 import {test,expect} from "@playwright/test";

 
 test("verify the url of the page",async({page})=>
    {
         await page.goto("https://the-internet.herokuapp.com/two_factor");
        await expect(page).toHaveURL(/\/two_factor/);

    });
    
test.only("Verify the heading of the login page",async ({page})=>
        {
    
            await page.goto("https://the-internet.herokuapp.com/two_factor");
            await expect(page.locator("h2")).toHaveText("Two-Factor Login");
        });

 test("Validate the home page heading ", async ({page})=>
    {
        await page.goto("https://the-internet.herokuapp.com/");
        await expect(page.getByRole("heading",{name:"Welcome to the-internet",
            exact:true})).toHaveText("Welcome to the-internet");
    });
 test.only("Validate the home page title ",async({page})=>
    {
        await page.goto("https://the-internet.herokuapp.com/");
        await expect(page).toHaveTitle("The Internet");
    });