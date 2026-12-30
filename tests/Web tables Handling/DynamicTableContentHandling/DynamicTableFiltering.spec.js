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
test("Verify dynamically updated table records after applying office filter", async ({ page }) => {

    await page.goto("https://datatables.net/examples/core/api/multi_filter_select.html");
    const table = page.locator("table#example");
    const rows = table.locator("tbody tr");
    const initialTotalRows = await rows.count();
    console.log("Initial total number of rows are ",initialTotalRows);
    const officeDropdown = table.locator("tfoot tr th:nth-of-type(3) select");
    await officeDropdown.selectOption(
        {
            label:"Tokyo"
        }
    )
    const updatedRowsData = await rows.allTextContents();
    console.log(updatedRowsData);
    const totalupdatedRows =await rows.count();
    const officeColumn =rows.locator("td:nth-of-type(3)");

    for(let i=0;i<totalupdatedRows;i++)
    {
   await expect(officeColumn.nth(i)).toHaveText("Tokyo");
    }
     await officeDropdown.selectOption("");
     await expect(rows).toHaveCount(initialTotalRows);
});