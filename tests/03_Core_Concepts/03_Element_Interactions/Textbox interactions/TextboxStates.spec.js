/*

There are three common textbox states.
1. Editable Textbox
An editable textbox allows a user to enter, modify and remove text.

HTML structure
<input type="text" id="username">

const username = page.locator("#username");

await expect(username).toBeEnabled();
await expect(username).toBeEditable();

await username.fill("Gaurav");

await expect(username).toHaveValue("Gaurav");


2.2. Read-only Textbox
A read-only textbox allows users to view its value, but they cannot modify it 
through normal user input.

const employeeId = page.locator("#employeeId");

await expect(employeeId).toBeEnabled();

await expect(employeeId).not.toBeEditable();

await expect(employeeId).toHaveValue("EMP101");

Retrieving the element state
console.log(await employeeId.isEnabled());
console.log(await employeeId.isEditable());

Important point
A read-only textbox can be enabled but not editable.

Disabled Textbox
A disabled textbox prevents normal user interaction and modification.
Real-world examples

- A textbox enabled only after selecting a checkbox.
- A shipping address field disabled until a delivery option is selected.
- An input field disabled while form submission is in progress.

HTML structure
<input type="text"
       id="address"
       value="Pune"
       disabled>

Playwright implementation
const address = page.locator("#address");

await expect(address).toBeDisabled();

await expect(address).not.toBeEditable();

await expect(address).toHaveValue("Pune");


Retrieving the element state
console.log(await address.isEnabled());
console.log(await address.isDisabled());
console.log(await address.isEditable());

*/

import { test, expect } from '@playwright/test';

test.use({
    headless: false
});

test("Verify different textbox states", async ({ page }) => {

    await page.setContent(`
        <label>Username</label>
        <input id="username" type="text">

        <label>Employee ID</label>
        <input id="employeeId" value="EMP101" readonly>

        <label>Address</label>
        <input id="address" value="Pune" disabled>
    `);

    // Editable textbox

    const username = page.locator("#username");

    await expect(username).toBeEnabled();
    await expect(username).toBeEditable();

    await username.fill("Gaurav");
    await expect(username).toHaveValue("Gaurav");


    // Read-only textbox

    const employeeId = page.locator("#employeeId");

    await expect(employeeId).toBeEnabled();
    await expect(employeeId).not.toBeEditable();
    await expect(employeeId).toHaveValue("EMP101");


    // Disabled textbox

    const address = page.locator("#address");

    await expect(address).toBeDisabled();
    await expect(address).not.toBeEditable();
    await expect(address).toHaveValue("Pune");

});