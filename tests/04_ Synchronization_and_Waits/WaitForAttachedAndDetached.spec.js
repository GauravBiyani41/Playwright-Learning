import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify attached, detached,visible,hidden states using waitFor", async ({ page }) => {

    await page.goto(
        "https://the-internet.herokuapp.com/add_remove_elements/"
    );

    const addButton = page.getByRole("button",{name:'Add Element',exact:true});
    const deleteButton = page.getByRole("button",{name:"Delete",exact:true});
    await addButton.waitFor({
        state:"attached",
        timeout:5000
    })
    await addButton.waitFor({
        state:"visible",
        timeout:5000
    })
    await deleteButton.waitFor({
        state:"hidden",
        timeout:5000
    })
     await deleteButton.waitFor({
        state:"detached",
        timeout:5000
    })
    await addButton.click();
    await deleteButton.waitFor({
        state:"attached",
        timeout:5000
    })
    await deleteButton.click();
    await deleteButton.waitFor({
        state:"detached",
        timeout:5000
    })


});