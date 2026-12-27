import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 3000
    }
});

test("Verify native multi-select dropdown operations", async ({ page }) => {
await page.setContent(`
        <select id="cars" multiple>
            <option value="1">Audi</option>
            <option value="2">BMW</option>
            <option value="3">Mercedes</option>
            <option value="4">Volvo</option>
            <option value="5">Lexus</option>
        </select>
    `);
const multiSelectDropdown = page.locator("#cars");
await multiSelectDropdown.selectOption([]);
await multiSelectDropdown.selectOption([
    {value:"1"},
    {value:"2"},
    {value:"3"},
    {value:"4"}
]);
await expect(multiSelectDropdown).toHaveValues(["1","2","3","4"]);
await multiSelectDropdown.selectOption([]);
await multiSelectDropdown.selectOption([
    {label:'Audi'},
    {label:'Mercedes'}

])
await expect(multiSelectDropdown).toHaveValues(["1","3"]);

await multiSelectDropdown.selectOption([
    {label:"BMW"},
    {value:"4"}
]);

await expect(multiSelectDropdown).toHaveValues(["2","4"]);

await multiSelectDropdown.selectOption([
    {index: 1},
    {index: 3}
]);
await expect(multiSelectDropdown).toHaveValues(["2","4"]);
});
