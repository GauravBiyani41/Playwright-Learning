import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify JavaScript alert handling", async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');
   let dialogType;
   let dialogMessage;
    page.once("dialog", async dialog=>{
        dialogType=dialog.type();
        dialogMessage=dialog.message();
        console.log("Type of the alert is ",dialogType);
        console.log("Message of the dialog is",dialogMessage);
        await dialog.accept();
    })

    const simpleAlert = page.getByRole("button",{name:"Simple Alert"});
    await simpleAlert.click();

    expect(dialogType).toBe('alert');
    expect(dialogMessage).toBe("I am an alert box!");

});