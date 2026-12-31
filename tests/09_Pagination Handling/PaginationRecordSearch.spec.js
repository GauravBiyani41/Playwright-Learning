import {test,expect} from"@playwright/test";

test.use({
    headless:false,
    launchOptions:
    {
        slowMo:1000
    }
});

test("Verify specific web table records using filtering",async({page})=>
{
 await page.goto("https://testautomationpractice.blogspot.com/");
 let productName = "Fitness Tracker";
 const table = page.locator("#productTable");
 const rows = table.locator("tbody tr");
 const pagination = page.locator("#pagination li a");
 const total = await pagination.count();
 let pageNumber=0;
 let productResult=false;
 for(let i=0;i<total;i++)
 {
    
    await pagination.nth(i).click()
    const matchedResult=rows.filter({
        hasText:productName,
    });
    if(await matchedResult.count()>0)
    {
        console.log("Product is been found on the page number ",i+1);
        const checkbox = matchedResult.getByRole("checkbox");
        await checkbox.check();
        await expect(checkbox).toBeChecked();
        productResult=true;
        break;
    }
 }
  expect(productResult).toBe(true);
});
