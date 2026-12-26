/*
1. What is the check() method?
Professional interview answer:
The check() method in Playwright is used to select a checkbox or radio button and 
ensure that the element is in a checked state.
If the element is already checked, Playwright does not perform an unnecessary 
click.
Syntax
await locator.check();

2. Selecting a radio button
Consider the following HTML:
<input type="radio" name="payment" id="upi">
<label for="upi">UPI</label>

<input type="radio" name="payment" id="card">
<label for="card">Credit Card</label>


Playwright implementation
const upi = page.getByRole("radio", {
    name: "UPI",
    exact: true
});

await upi.check();

await expect(upi).toBeChecked();
4. How does check() work internally?
Playwright generally performs the following steps:
1. Verifies that the target is a checkbox or radio button.
2. Checks whether the element is already selected.
3. If already selected, returns without clicking.
4. Otherwise, performs the required actionability checks.
5. Scrolls the element into view if necessary.
6. Clicks the element.
7. Verifies that the element is now checked.
If the expected checked state cannot be achieved, the operation fails.
*/

import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify checkbox selection using check method", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/checkboxes");
    const checkbox1 = page.locator("#checkboxes input").first();
    await checkbox1.check();
    const checkbox2 = page.locator("#checkboxes input").last();
    await checkbox2.check();
    await expect(checkbox1).toBeChecked();
    await expect(checkbox2).toBeChecked();
});