import { test, expect } from "@playwright/test";
test.use(
    {
        headless:false,
        launchOptions:
        {
            slowMo:2000
        }
    }
)
test("Verify multiple window handling using popup event", async ({ page, context }) => {

    await page.goto("https://the-internet.herokuapp.com/windows");
    const clickHereLink = page.getByRole("link",{name:"Click Here",exact:true});
  const [newPage]= await Promise.all(
     [ 
    page.waitForEvent("popup"),
    clickHereLink.click()
   ]);
   // const newPage =await pagePromise;
    await expect(newPage.locator("h3")).toHaveText("New Window");
    await expect(newPage).toHaveURL(/windows\/new/);
    expect(context.pages()).toHaveLength(2);
    await expect(page).toHaveURL("https://the-internet.herokuapp.com/windows");
    
});