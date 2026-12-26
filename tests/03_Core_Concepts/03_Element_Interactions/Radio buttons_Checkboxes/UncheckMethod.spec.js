/*
What is the uncheck() method?
Professional interview answer:

The uncheck() method in Playwright is used to deselect a checkbox and ensure 
that it is in an unchecked state.

Before performing the action, Playwright checks the current state of the element.
 If the checkbox is already unchecked, Playwright does not perform an additional 
 click.
3. Different examples
Example 1: Deselecting a checkbox
const checkbox = page.getByRole("checkbox").first();

await checkbox.check();

await expect(checkbox).toBeChecked();

await checkbox.uncheck();

await expect(checkbox).not.toBeChecked();


Example 2: Calling uncheck() on an already unchecked checkbox
await checkbox.uncheck();

await checkbox.uncheck();

await checkbox.uncheck();

Example 3: Deselecting one checkbox without affecting another
await checkbox1.check();
await checkbox2.check();

await checkbox1.uncheck();

await expect(checkbox1).not.toBeChecked();

await expect(checkbox2).toBeChecked();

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
    await checkbox1.check();
    const checkbox2 = page.locator("#checkboxes input").last();
    await checkbox2.check();
    await expect(checkbox1).toBeChecked();
    await expect(checkbox2).toBeChecked();

    await checkbox1.uncheck();
    await expect(checkbox1).not.toBeChecked();
    await checkbox2.uncheck();
    await expect(checkbox2).not.toBeChecked();
});