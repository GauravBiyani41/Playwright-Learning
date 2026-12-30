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
  const products =[];
 const pageTable = page.locator("#productTable");
 const rows = pageTable.locator("tbody tr");
 const pagination = page.locator("#pagination li a");
 const totalPage = await pagination.count();
  for(let i=0; i<totalPage;i++)
  { console.log("page is ",i+1);
    await pagination.nth(i).click();
   
   const product = await rows.locator("td:nth-of-type(2)").allInnerTexts();
   products.push(...product);
    

  }
console.log(products.length);
});

