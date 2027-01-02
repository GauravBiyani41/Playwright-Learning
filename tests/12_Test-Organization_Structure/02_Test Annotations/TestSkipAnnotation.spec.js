import {test,expect} from "@playwright/test";

test("Verifying the test.skip() annotation inside the test case",async ({page})=>
{
    console.log("Before the test.skip executed it ");
    test.skip();
    console.log("After the test.skip() will not be executed ");
})

 test("verify the url of the page",async({page})=>
    {
         await page.goto("https://the-internet.herokuapp.com/two_factor");
        await expect(page).toHaveURL(/\/two_factor/);

    });
    
test.skip("Verify the heading of the login page",async ({page})=>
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
 test.skip("Validate the home page title ",async({page})=>
    {
        await page.goto("https://the-internet.herokuapp.com/");
        await expect(page).toHaveTitle("The Internet");
    });