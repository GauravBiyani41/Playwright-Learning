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
test("Verify identification and interaction with multiple browser pages", async ({ page, context }) => {

    await page.goto("https://the-internet.herokuapp.com/windows");
     const clickHereLink = page.getByRole("link",{name:"Click Here",exact:true});
    const pagePromise = page.waitForEvent("popup");
    await clickHereLink.click();
    const newPage =await pagePromise;
    const totalPages = context.pages();
    let count=0;
    console.log("Total number of the pages open in context are ",context.pages().length);
    for(const pages of totalPages)
    { ++count;
        console.log("Url of the page open number ",count , "is", pages.url());
        console.log("Title of the page number ",count," is ", await pages.title());
    }
     const requiredPage=totalPages.find(p=>p.url().includes("/windows/new"));
     expect(requiredPage).toBeDefined();
    await expect(requiredPage.locator("h3")).toHaveText("New Window");

    await page.bringToFront();
     expect(context.pages()).toHaveLength(2);
    await newPage.close();
    console.log("Is the new page closed ",newPage.isClosed());
   
    expect(newPage.isClosed()).toBe(true);
    expect(page.isClosed()).toBe(false);
    expect(context.pages()).toHaveLength(1);
    console.log("Is the main page is been closed ",page.isClosed());

});