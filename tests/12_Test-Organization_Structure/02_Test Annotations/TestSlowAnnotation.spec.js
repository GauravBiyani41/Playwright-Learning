import {test,expect} from "@playwright/test";

test("Verifying the test.slow annotation inside the test case",async ({page})=>
{   console.log('Time out of the test before the test.slow is',test.info().timeout);
    console.log("Before the test.skip executed it ");
    test.slow();
    console.log("After the test.slow() will executed ",test.info().timeout);
})

 test("verify the url of the page",async({page})=>
    {
       
         await page.goto("https://the-internet.herokuapp.com/two_factor");
        await expect(page).toHaveURL(/\/two_factor/);
           console.log("After the test.slow() will executed ",test.info().timeout);

    });
    
test("Verify the heading of the login page",async ({page})=>
        {
    
            await page.goto("https://the-internet.herokuapp.com/two_factor");
            await expect(page.locator("h2")).toHaveText("Two-Factor Login");
              console.log('Time out of the without test.slow is',test.info().timeout);
        });

 test("Validate the home page heading ", async ({page})=>
    {
        await page.goto("https://the-internet.herokuapp.com/");
        await expect(page.getByRole("heading",{name:"Welcome to the-internet",
            exact:true})).toHaveText("Welcome to the-internet");
    });
 test("Validate the home page title ",async({page})=>
    {
        await page.goto("https://the-internet.herokuapp.com/");
        await expect(page).toHaveTitle("The Internet");
    });