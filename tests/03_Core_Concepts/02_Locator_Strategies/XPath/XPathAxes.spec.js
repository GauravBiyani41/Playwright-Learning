/*
Example 1: Locate both input elements
//div[@id='login']/child::input

Example 2: Locate only the username
//div[@id='login']/child::input[@id='username']
Example 3: Locate the Login button
//div[@id='login']/child::button

Alternatively:
//div[@class='nav-line-1-container']/span

1. What is the Ancestor Axis?
The ancestor:: axis is used to locate elements that are above the current element
 in the HTML hierarchy.

Unlike the parent axis, which moves only one level upward, the ancestor axis 
can navigate to multiple higher levels.

//element/ancestor::tagname

3. Different examples
Example 1: Locate the immediate parent
//span[text()='Hello, sign in']/parent::div


Identifies:
<div class="nav-line-1-container">


Example 2: Locate the ancestor anchor tag
//span[text()='Hello, sign in']/ancestor::a


Identifies the a element two levels above the span.
Example 3: Locate a specific higher-level div
//span[text()='Hello, sign in']/ancestor::div[@id='nav-link-accountList']


Identifies:
<div id="nav-link-accountList">


Example 4: Locate all ancestor div elements
//span[text()='Hello, sign in']/ancestor::div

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

test("Verifying based on the Xpath Axes",async({page})=>
{
    await page.goto("https://www.amazon.in/");
    const locateParent = page.locator("//span[text()='Hello, sign in']/parent::div");
    await locateParent.hover();

    const locateChild= page.locator("//div[@id='nav-link-accountList']/child::a/child::span");
    await locateChild.hover();

    const locateAncestor = page.locator("//span[text()='Hello, sign in']/ancestor::div[2]");
    await locateAncestor.hover();

    const locateAncestor2=page.locator("//span[text()='Hello, sign in']/ancestor::div[@id='nav-link-accountList']");
    await locateAncestor2.hover();

    const locateDescendant = page.locator("//div[@id='nav-link-accountList']/descendant::span[2]");
    await locateDescendant.hover();

    const locateDescendant2=page.locator("//div[@id='nav-link-accountList']/descendant::span[text()='Hello, sign in']");
    await locateDescendant2.hover();

    const locateFollowingSibling = page.locator("//div[@id='nav-xshop-container']/descendant::ul/li[1]/following-sibling::li[1]//a");
    await locateFollowingSibling.hover();

    const locatePrecedingSibling = page.locator("//div[@id='nav-xshop-container']/descendant::ul/li[3]/preceding-sibling::li/descendant::a[text()='Amazon Pay']");
    locatePrecedingSibling.hover();
})