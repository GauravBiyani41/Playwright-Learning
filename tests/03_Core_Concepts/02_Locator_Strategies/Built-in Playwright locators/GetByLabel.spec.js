/*Examples
Scenario 1: Using for and id attributes
HTML:
<label for="username">Username</label>

<input id="username" type="text"></input>

await page.getByLabel('Username').fill('Gaurav');

Scenario 2: Input nested inside a label
HTML:
<label>
    Password
    <input type="password">
</label>

await page.getByLabel('Password').fill('Test123');

Scenario 3: Using the aria-label attribute
HTML:
<input type="text" aria-label="Search Products">

await page.getByLabel('Search Products').fill('mobile');

Scenario 4: Using the aria-labelledby attribute
HTML:
<span id="emailLabel">Email Address</span>

<input type="email" aria-labelledby="emailLabel">

await page.getByLabel('Email Address').fill('gaurav@example.com');

Multiple practical examples
Checkbox
<label>
    <input type="checkbox">
    Remember me
</label>


await page.getByLabel('Remember me').check();


Radio button
<label>
    <input type="radio" name="gender" value="male">
    Male
</label>


await page.getByLabel('Male', {
    exact: true
}).check();


Here, exact matching avoids unintentionally matching another label such as Female.
Dropdown
<label for="country">Country</label>

<select id="country">
    <option value="IN">India</option>
    <option value="US">USA</option>
</select>


await page.getByLabel('Country').selectOption('IN');

*/

import {test,expect} from "@playwright/test";

test.use(
    {
        headless:false,
        launchOptions:
        {
            slowMo:2000
        }
    }
);

test("Verify getByLabel locator",async({page})=>
{
await page.goto("https://www.amazon.in/");
const searchBox= page.getByLabel("Search Amazon.in");
await searchBox.fill("Mobile");
await expect(searchBox).toHaveValue("Mobile");
await searchBox.press('Enter');
});