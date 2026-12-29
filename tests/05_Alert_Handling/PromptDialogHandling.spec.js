import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify prompt dialog handling", async ({ page }) => {

    await page.goto(
        "https://testautomationpractice.blogspot.com/"
    );
    let typeOfDialog,message,defaultvalue;
    page.once("dialog",async dialog=>
    {
      typeOfDialog=dialog.type();
      message=dialog.message();
      defaultvalue = dialog.defaultValue();
      console.log(typeOfDialog,message,defaultvalue);
      await dialog.accept("My name is Gaurav");
      console.log("default value entered is ",dialog.defaultValue());
      console.log("message of the dialog box is ",message);
    }
    );
    await page.getByRole("button",{name:'Prompt Alert'}).click();

     expect(typeOfDialog).toBe('prompt');
     expect(message).toBe("Please enter your name:");
     expect(defaultvalue).toBe("Harry Potter");
     expect(page.locator("#demo")).toHaveText("Hello My name is Gaurav! How are you today?")
    page.once("dialog",async dialog=>
    {
      
      await dialog.dismiss();
      
    }
    );
    await  page.getByRole("button",{name:'Prompt Alert'}).click();
    await expect(page.locator("#demo")).toHaveText("User cancelled the prompt.");


});