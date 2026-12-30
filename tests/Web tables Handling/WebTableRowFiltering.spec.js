import {test,expect} from"@playwright/test";

test.use({
    headless:true,
    launchOptions:
    {
        slowMo:1000
    }
});

test("Verify specific web table records using filtering",async({page})=>
{
 await page.goto("https://the-internet.herokuapp.com/tables");
 const table = page.locator("table#table2");
 const rows = table.locator("tbody tr");
 const requiredRow =rows.filter({
    hasText:"John"
 })
 console.log(await requiredRow.allTextContents());
 const lastRequiredName =await requiredRow.locator("td.last-name").first().textContent();
 expect(lastRequiredName).toBe("Smith");

 const jasonRow = rows.filter(
    {
        has : page.getByRole("cell",{
            name:"Jason",
            exact:true
        })
    }

 );
 await expect(jasonRow.locator("td.dues")).toHaveText("$100.00");

});