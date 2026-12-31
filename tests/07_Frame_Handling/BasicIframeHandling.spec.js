import {test ,expect} from"@playwright/test";

test.use({
    headless:false,
    launchOptions:{
        slowMo:2000
    }
})

test("Verify input interaction inside an iframe",async ({page})=>
{
 await page.goto("https://the-internet.herokuapp.com/iframes_advanced");
 const iframe = page.frameLocator("#sandboxed-frame");
 const clickButton = iframe.getByRole("button",{name:"Send a message to the page"});
 await expect(clickButton).toHaveText("Send a message to the page");
 await clickButton.click();
 const buttonTextAfterClick=iframe.getByRole("button",{name:"Message sent"});
 await expect(buttonTextAfterClick).toHaveText("Message sent");
})