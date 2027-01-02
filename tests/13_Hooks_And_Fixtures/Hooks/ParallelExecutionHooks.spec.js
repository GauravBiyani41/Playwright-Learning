import{test,expect} from "@playwright/test";

test.describe.configure({
    mode:"parallel"
});
test.beforeAll(async({},testInfo) =>
{
    console.log("Before-all worker",testInfo.workerIndex);
});
test.beforeEach(async({page},testInfo) =>
{
    console.log("Before-Each worker",testInfo.workerIndex);
     await page.goto("https://the-internet.herokuapp.com/")
})
test.afterAll(async({},testInfo) =>
{
    console.log("After-all worker",testInfo.workerIndex);
});

test.afterEach(async({},testInfo) =>
{
    console.log("After-Each worker",testInfo.workerIndex);

})
    test("Validate the home page title ",async({page},testInfo)=>
    {
         console.log("Test Case 1 - Worker:", testInfo.workerIndex);

        await expect(page).toHaveTitle("The Internet");
    });
    test("Validate the home page heading ", async ({page},testInfo)=>
    {
         console.log("Test Case 2 - Worker:", testInfo.workerIndex);

        await expect(page.getByRole("heading",{name:"Welcome to the-internet",
            exact:true})).toHaveText("Welcome to the-internet");
    });
    test("Verify the URL of page",async ({page},testInfo)=>
    {
  console.log("Test Case 3 - Worker:", testInfo.workerIndex);


        await expect(page).toHaveURL("https://the-internet.herokuapp.com/");
    });