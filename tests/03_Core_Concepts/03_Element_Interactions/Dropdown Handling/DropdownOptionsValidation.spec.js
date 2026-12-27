import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify native single-select dropdown operations", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/dropdown");

    const dropdown = page.locator("select#dropdown");
    const options = dropdown.locator("option")

    const total =await options.count();

    await expect(options).toHaveCount(3);

    console.log(await options.allTextContents());
    const allOptions = await options.all();
    for(const option of allOptions)
    {
        console.log(await option.textContent());
        console.log(await option.getAttribute('value'));
    }
   const selectSecondOptions = await dropdown.selectOption("2");
   console.log(await dropdown.inputValue());

   //console.log(await dropdown.textContent());
   const selectedOption =dropdown.locator("option:checked");
   console.log(await selectedOption.textContent());

});