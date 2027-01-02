import {test,expect} from "@playwright/test";

test.beforeAll(async ()=>
{
    console.log("Executed the beforeAll hook successfully");
})
test.beforeEach( async({page},testInfo) =>
{
    
 console.log("Before the every test case execution running");
 console.log('Test title is ',testInfo.title);
 await page.goto("https://the-internet.herokuapp.com/");
 
}
);

test.afterEach(async ({},testInfo)=>
{
    console.log("After execution of each test case ");
    console.log("Test tile is ",testInfo.title);
    console.log("Test status is ",testInfo.status);
    console.log("Test is been executed for duration of ",testInfo.duration);

})

test.afterAll(async ()=>
{
    console.log("Executed the afterAll hook successfully");
})

test("validate the home page title",async ({page})=>
{
 await expect(page).toHaveTitle("The Internet"); 
 console.log("Test Case 1 executed");
});

test("Validate the home page URL ",async({page})=>
{
await expect(page).toHaveURL("https://the-internet.herokuapp.com/");
console.log("Test Case 2 executed");
});