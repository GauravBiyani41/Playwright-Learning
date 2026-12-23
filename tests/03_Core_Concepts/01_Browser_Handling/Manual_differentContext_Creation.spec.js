import{test,expect,chromium} from '@playwright/test';

test("creation and validation of different context",async()=>
{
    const browser = await chromium.launch({
        headless:false
    })
     // Creating two independent browser contexts
    const context1 = await browser.newContext();
    const context2 = await browser.newContext();

      // Creating one page inside each context
    const page1 = await context1.newPage();
    const page2 = await context2.newPage();
    // Navigating both pages to the same website
    await  page1.goto("https://www.amazon.com/");
    await page2.goto("https://www.amazon.com/");

       // Adding a cookie to Context 1
       await context1.addCookies([
        {
            name:"username",
            value:"Gaurav",
            url:"https://www.amazon.com/"

        }
       ]);

        // Adding a cookie to Context 2
    await context2.addCookies([
        {
            name: 'username',
            value: 'Saurav',
            url: "https://www.amazon.com/"
        }
    ]);
// Retrieving cookies from both contexts
const cookies1 = await context1.cookies();
const cookies2 = await context2.cookies();

 console.log("Context 1 cookies:", cookies1);
 console.log("Context 2 cookies:", cookies2);

 // Verifying session isolation
    expect(cookies1.find(cookie => cookie.name === 'username').value)
        .toBe('Gaurav');

    expect(cookies2.find(cookie => cookie.name === 'username').value)
        .toBe('Saurav');

    await context1.close();
    await context2.close();
    await browser.close();

})