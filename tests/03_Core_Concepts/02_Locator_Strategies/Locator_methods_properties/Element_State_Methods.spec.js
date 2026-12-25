import { test, expect } from '@playwright/test';
test.use(
    {
        headless:false,
      launchOptions:{
        slowMo:3000
      }
    }
)

test("Verifying element state methods",async({page})=>
{
    await page.goto("https://www.amazon.in/");
    const searchBox = page.locator("#twotabsearchtextbox");
    console.log("Is search box visible",await searchBox.isVisible());
    console.log("Is search box is hidden ",await searchBox.isHidden());
    console.log("Is searchbox editable ",await searchBox.isEditable());
    console.log("Is searchbox is disbaled",await searchBox.isDisabled());
    console.log("Is search box is enabled ",await searchBox.isEnabled());


    await searchBox.fill("Laptop");
    await searchBox.press('Enter');

    const brandCheckBox= page.locator("//span[text()='HP']/preceding-sibling::div//i");
    await brandCheckBox.check();
    console.log("Is brandcheckbox is checked ",await brandCheckBox.isChecked());
    await brandCheckBox.uncheck();
    console.log("Is brandcheckox is check",await brandCheckBox.isChecked());

});