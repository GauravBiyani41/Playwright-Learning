/*
We will cover four important XPath functions.
Function	Purpose
text()	Select direct text nodes
contains()	Partial match
starts-with()	Match starting characters
normalize-space()	Normalize unnecessary whitespace
ends-with() --Match ending characters

text()
Technically, text() selects the direct text nodes of an element. It can be used to 
identify elements based on their displayed text.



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

test("Verifying based on the Xpath Functions",async({page})=>
{
    await page.goto("https://www.amazon.in/");
    const amazonLogo=page.locator('//a[@id="nav-logo-sprites" and @aria-label="Amazon.in" ]');
    await amazonLogo.click();
    const account=page.locator('//div[@id="nav-link-accountList"]/a/span[contains(text(),"Account & Lists")]');
    await account.hover();
    const returns = page.locator("//a[@id='nav-orders']/span[text()='Returns']");
    await returns.hover();
    const searchBox = page.locator("//input[contains(@id,'twotabsearchtextbox')]");
    await searchBox.fill("Laptop");
    await searchBox.press('Enter');
    const getItTodayCheckBox=page.locator("//div[@id='deliveryRefinements']//a[contains(@aria-label,'Apply the filter Get It Today to narrow results')]")
    await getItTodayCheckBox.click();
    await page.goBack();
    const searchBox1=page.locator("//input[starts-with(@id,'twotab')]");
    await searchBox1.fill("Mobiles");
    await expect(searchBox1).toHaveValue("Mobiles");

    const kindleEbooks = page.locator("//div[@id='nav-xshop-container']//ul//a[starts-with(text(),'Kindle')]");
    await kindleEbooks.hover();

    //using Normalize-Space
    const account1= page.locator("//div[@id='nav-link-accountList']/a/span[normalize-space(text())='Account & Lists']");
    await account1.hover();
})

