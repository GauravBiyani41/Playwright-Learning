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
    const columnHeading = table2.locator("th");
    console.log("Column heading is ",await columnHeading.allTextContents());
    console.log("First row is ",columnHeading)
    const fetchRows =table2.locator("tbody tr");
    console.log("first row details are ",await fetchRows.first().allInnerTexts());
    console.log("first row details are ",await fetchRows.last().allInnerTexts());
    const firstNameFromSecondRow = fetchRows.nth(1).locator("td").nth(1);
    const firstName=await firstNameFromSecondRow.textContent();
    expect(firstName).toBe("Frank");
    await expect(firstNameFromSecondRow).toHaveText("Frank");
    const retrieveAllDataFromLastName = await table2.locator("tbody td.last-name").allTextContents();
    console.log(retrieveAllDataFromLastName);
    const retrieveAllDataFromDeus = await table2.locator("tbody td.dues").allTextContents();
    console.log(retrieveAllDataFromDeus);
});