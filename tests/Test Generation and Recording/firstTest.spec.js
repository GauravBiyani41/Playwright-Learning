import {test,expect} from "@playwright/test";
//Defining the test cases using test
test("Verify the website title ",async({page}) => 
{
    await page.goto("https://www.amazon.com/");
    console.log('Actual title of the page is ',await page.title());
    await expect(page).toHaveTitle(/Amazon\.com/);
}
);
//expect is used for the assertions 
// async({page}) The page fixture represents a browser tab or page that Playwright provides
// to our test.