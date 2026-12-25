/**
 XPath using a single attribute
Syntax
//tagname[@attribute='value']
attribute	XPath
ID	//input[@id='username']
Name	//input[@name='email']
Type	//input[@type='text']
Placeholder	//input[@placeholder='Enter email']

XPath using any tag — Wildcard *
If you don't want to specify the HTML tag name, you can use *.
//*[@id='username']

await page.locator("//*[@id='username']").fill('Gaurav');
//input[@type='text' and @name='email']
//input[@type='text'][@name='email']

XPath using multiple attributes — or
We use or when at least one of the specified conditions must be satisfied.
//input[@name='username' or @name='email']

 */

import{test,expect} from '@playwright/test';

test.use(
    {
        headless:false,
        launchOptions:
        {
            slowMo:2000
        }
    }
)

test("Verifying based on the Xpath Attributes",async({page})=>
{
    await page.goto("https://www.amazon.in/");
    const amazonLogo=page.locator('//a[@id="nav-logo-sprites" and @aria-label="Amazon.in" ]');
    await amazonLogo.click();
    const account=page.locator('//div[@id="nav-link-accountList" and @class="nav-div" ]');
    await account.hover();
})