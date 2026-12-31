import{test,expect} from"@playwright/test";
test.use(
    {
        headless:false,
        launchOptions:{
            slowMo:1000
        }
    }
)
test("Verify date selection using calendar navigation",async ({page})=>
{
    await page.goto("https://demoqa.com/date-picker");
    const datePicker  = page.locator("#datePickerMonthYearInput");
    await datePicker.click();
    const currentmonthYearSelected = page.locator(".react-datepicker__current-month");
    console.log("Current selected date is ",datePicker.innerText());
    const monthDropdown = page.locator(".react-datepicker__month-select");
    await monthDropdown.selectOption("August");
    const yearDropdown = page.locator(".react-datepicker__year-select");
    await yearDropdown.selectOption("2029");
    const dateSelection = page.getByRole("gridcell",{name:"Choose Wednesday, August 15th, 2029",exact:true});
    await dateSelection.click();
    await expect(datePicker).toHaveValue("08/15/2029");
    console.log(await datePicker.inputValue());

});