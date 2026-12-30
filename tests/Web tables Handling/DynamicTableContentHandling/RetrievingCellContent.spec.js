import{test,expect} from"@playwright/test";

test.use(
    {
        headless:true,
        launchOptions :
        {
            slowMo:1000
        }
    }
);

test("Verify Chrome CPU utilization before and after page reload",async({page})=>
{
    await page.goto("https://testautomationpractice.blogspot.com/");
    const table = page.locator("#taskTable");
    const rows = table.locator("tbody tr");
    const heading = table.locator("thead th");
    async function verifyChromeUsage()
    {
    const headingText = await heading.allTextContents();
    const cpuIndex = headingText.indexOf("CPU (%)");
    // console.log(cpuIndex);
    // console.log(headingText);
    expect(cpuIndex).toBeGreaterThanOrEqual(0);
    const chromeRow = rows.filter({
        has:page.getByRole("cell",
            {
                name:"Chrome",
                exact:true
            }
        )
    });

    const cell = await chromeRow.locator("td").nth(cpuIndex).innerText();
    console.log("cell values is ",cell);
    const actualStatement = `CPU load of Chrome process: ${cell}`;
    const expectedStatement = await page.locator("#displayValues p").first().innerText();
    expect(actualStatement).toBe(expectedStatement);
        
    }
    
//Before loading 
   await verifyChromeUsage();
   await page.reload();
   //After loading it 
   await verifyChromeUsage();

});