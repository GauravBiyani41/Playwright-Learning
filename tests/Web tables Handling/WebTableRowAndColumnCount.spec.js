import {test,expect} from"@playwright/test";

test.use({
    headless:true,
    launchOptions:
    {
        slowMo:1000
    }
});

test("Verify web table rows, columns and cells",async({page})=>
{
    await page.goto("https://the-internet.herokuapp.com/tables");

    const table2 = page.locator("table#table2");
    const rows = table2.locator("tbody tr")
    console.log("Numbers of the rows are ",await rows.count());
    const columns = table2.locator("thead th");
    console.log("Numbers of the rows are ",await columns.count());

    const rowsIncludingHeader = table2.locator("tr");
    console.log("Number of the rows including header ",await rowsIncludingHeader.count());
    
    const cellsCount = await table2.locator("tbody td").count();
    console.log("Total number of cells ",cellsCount);

    await expect(table2.locator("tbody tr")).toHaveCount(4);

    await expect(table2.locator("tbody tr:nth-of-type(1) td")).toHaveCount(6);

    for(const row of await rows.all())
    {
        await expect( row.locator("td")).toHaveCount(6);
    }
});