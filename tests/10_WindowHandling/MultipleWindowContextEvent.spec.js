import {test , expect} from"@playwright/test";

test.use(
    {
        headless:false,
        launchOptions:
        {
            slowMo:2000
        }
    }
)

test("Verify multiple window handling using context page event",async({page,context})=>
{
await page.goto("https://the-internet.herokuapp.com/windows");

const link = page.getByRole("link",{name :"Click Here",exact:true});
const newPagePromise = context.waitForEvent("page");
await link.click();
const newPage = await newPagePromise;
await expect(newPage).toHaveURL(/windows\/new/);
await expect(newPage.locator("h3")).toHaveText("New Window");
expect(context.pages()).toHaveLength(2);

await expect(page.locator("h3")).toHaveText("Opening a new window");

});