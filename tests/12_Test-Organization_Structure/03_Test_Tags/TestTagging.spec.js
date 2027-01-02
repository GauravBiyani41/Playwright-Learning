import {test,expect} from "@playwright/test";

test("validate the home page title @smoke", async ({page})=>
{
    await page.goto("https://the-internet.herokuapp.com/");
    await expect(page).toHaveTitle("The Internet"); 
})

test("Validate the home page URL ",{tag: [
    "@smoke","@regression"
]}, async ({page})=>
{
  await page.goto("https://the-internet.herokuapp.com/");
  await expect(page).toHaveURL("https://the-internet.herokuapp.com/");
}
);