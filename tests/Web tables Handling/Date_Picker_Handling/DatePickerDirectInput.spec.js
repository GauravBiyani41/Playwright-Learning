import{test,expect} from"@playwright/test";
test.use(
    {
        headless:false,
        launchOptions:{
            slowMo:1000
        }
    }
)

test("Verify date selection using direct input",async ({page})=>
{
    await page.goto("https://demoqa.com/date-picker");
    const datePicker = page.locator("#datePickerMonthYearInput");
    await datePicker.fill("12/30/2026");
    await expect(datePicker).toHaveValue("12/30/2026");
    console.log("Input value entered is ",await datePicker.inputValue());

})