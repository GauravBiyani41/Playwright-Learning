import {test,expect} from"@playwright/test";

test.use({
    headless:true,
    launchOptions:
    {
        slowMo:1000
    }
});

test("Retrieving Web Table Data",async({page})=>
{
 await page.goto("https://the-internet.herokuapp.com/tables");

    const table2 = page.locator("table#table2");
    const rows = table2.locator("tbody tr");
    let rowCount=0;
    const tableData=[];
    for (const row of await rows.all())
    {
        rowCount++;
        const data =await row.locator("td").allTextContents();
        console.log("Containing data in the row",rowCount,data);
        tableData.push(data);

    }
  console.log(tableData);
  expect(tableData.length).toBe(4);
  expect(tableData[1][1]).toBe("Frank");
  expect(tableData[2][3]).toBe("$100.00")


});