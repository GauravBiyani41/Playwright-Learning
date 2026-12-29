import{test , expect } from "@playwright/test";

test.use(
    {
        headless:false,
        launchOptions:
        {
            slowMo:1000
        }
    }
)

test("Verification of the confirmation Pop up ",async({page})=>
{
    await page.goto("https://testautomationpractice.blogspot.com/");
     let dialogType;
     let dialogMessage;
    page.once("dialog", async dialog=>
    {   
        dialogType=dialog.type();
        dialogMessage=dialog.message();
        console.log("type of the dialog is ",dialogType);
        console.log("message of the dialog is ",dialogMessage);
        await dialog.accept();

    }
    );
    const confirmationDialog = page.getByRole("button",{name:"Confirmation Alert"});
    await confirmationDialog.click();
    expect(dialogType).toBe('confirm');
    expect(dialogMessage).toBe('Press a button!');
    await expect(page.locator("#demo")).toHaveText("You pressed OK!");

    page.once("dialog", async dialog=>
    {   
        await dialog.dismiss();

    });
    await confirmationDialog.click();
    await expect(page.locator("#demo")).toHaveText("You pressed Cancel!");
})