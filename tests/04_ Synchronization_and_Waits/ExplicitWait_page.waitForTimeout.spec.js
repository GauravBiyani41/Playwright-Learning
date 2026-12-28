import {test ,expect} from "@playwright/test";
test.use(
    {
        headless:false,
        launchOptions:
        {
            slowMo:1000
        }
    }
)

test("Verify the Explicit hard wait",async({page})=>
{
    await page.goto("https://the-internet.herokuapp.com/dynamic_loading/1");
    await page.getByRole("button", { name: "Start" }).click();
    await page.waitForTimeout(10000);
    await expect(page.locator("#finish")).toBeVisible();

})