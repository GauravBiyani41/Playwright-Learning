import{test ,expect} from "@playwright/test";

test.describe("Outer Descrie block ", ()=>
{

    test.beforeAll("Outer before all method", async()=>
    {
        console.log("outer before all method call");
    });
    test.beforeEach("Outer before each method ",async({page}) =>{
         await page.goto("https://the-internet.herokuapp.com/");
        console.log("outer before each method call");

    });
    test.afterEach("Outer after each method",async({})=>
    {
     console.log("outer after each method call");
    });

    test.afterAll("Outer after all block ",()=>
    {
        console.log("outer after all method call");
    })
     test.describe("Inner describe block",()=>
    {
        test.beforeAll("inner before all method", async()=>
    {
        console.log("inner before all method call");
    });
    test.beforeEach("inner before each method ",async({}) =>{
        console.log("inner before each method call");

    });
    test("Validating the heading of the Application",async ({page})=>
    {
         await expect(page).toHaveTitle("The Internet");
      
    });
    test.afterEach("inner after each method",async({})=>
    {
     console.log("inner after each method call");
    });

    test.afterAll("inner after all block ",()=>
    {
        console.log("inner after all method call");
    });
    });
});
