/*

What is the setChecked() method?
Professional interview answer:

The setChecked() method in Playwright is used to set the desired checked state of
 an element by passing a Boolean value.

It allows us to dynamically select or deselect a checkbox using the same method, 
making it particularly useful in conditional and data-driven automation scenarios.

Syntax
await locator.setChecked(true);

await locator.setChecked(false);


Boolean value	      Operation
true	          Selects the checkbox
false	          Deselects the checkbox

2. Different examples
Example 1: Selecting a checkbox
await checkbox1.setChecked(true);

await expect(checkbox1).toBeChecked();


This is equivalent to:
await checkbox1.check();


Example 2: Deselecting a checkbox
await checkbox1.setChecked(false);

await expect(checkbox1).not.toBeChecked();


This is equivalent to:
await checkbox1.uncheck();


Example 3: Calling setChecked() repeatedly
await checkbox1.setChecked(true);

await checkbox1.setChecked(true);

await checkbox1.setChecked(true);

await expect(checkbox1).toBeChecked();


The checkbox remains checked because setChecked() ensures the desired state 
instead of toggling it.
*/

import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify checkbox selection and deselection", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/checkboxes");
    const checkbox1 = page.locator("#checkboxes input").first();
    await checkbox1.setChecked(true);
    const checkbox2 = page.locator("#checkboxes input").last();
    await checkbox2.setChecked(true);
    await expect(checkbox1).toBeChecked();
    await expect(checkbox2).toBeChecked();

    await checkbox1.setChecked(false);
    await expect(checkbox1).not.toBeChecked();
    await checkbox2.setChecked(false);
    await expect(checkbox2).not.toBeChecked();
});