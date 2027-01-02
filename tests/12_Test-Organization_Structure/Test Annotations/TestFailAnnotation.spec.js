import {test , expect } from "@playwright/test";

test.fail("Validate the home page ", async({page})=>
{
    await page.goto("https://the-internet.herokuapp.com/");
    await expect(page).toHaveURL("https://the-internet.herokuapp.com/xdgfsfvx");

})

test("Validate the home page title ", async ({page})=>
{
    await page.goto("https://the-internet.herokuapp.com/");
    await expect(page).toHaveTitle("The Internet");
})

test("Validate login functionality title",async ({page})=>
{
    await page.goto("https://the-internet.herokuapp.com/two_factor");
    test.fail();
    await expect(page).toHaveTitle("The Internet dsfsm");
    
})

test("Validate login page heading ",async ({page,browserName})=>
{
    test.fail(browserName==="firefox", 
        "it is expected to fail as it is known application defect");

          await page.goto("https://the-internet.herokuapp.com/two_factor");
          await expect(page.locator("h2")).toHaveText("Two-Factor Login");


})