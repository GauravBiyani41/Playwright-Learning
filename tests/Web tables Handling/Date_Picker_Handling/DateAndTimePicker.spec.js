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
    const dateAndTime = page.locator("#dateAndTimePickerInput");
    const month="August";
    const targetYear="2029";
    await dateAndTime.click();
    const expectedValue = "August 15, 2029 7:00 PM";
    //const currentSelectedMonthAndYear = page.locator(".react-datepicker__current-month");
    const monthDropdown = page.locator(".react-datepicker__month-read-view");
    await monthDropdown.click();
    const monthSelection = page.locator(".react-datepicker__month-dropdown div");
    const totalMonths = await monthSelection.count();
    for(let i=0;i<totalMonths;i++)
    {
        if(await monthSelection.nth(i).innerText()===month)
        {
            await monthSelection.nth(i).click();
            break;
        }
    }

    const yearDropdown = page.locator(".react-datepicker__year-read-view");
    await yearDropdown.click();
    const yearCount = page.locator(".react-datepicker__year-option");
    const totalYearCount =await yearCount.count();
    for(let i=0;i<totalYearCount;i++)
    {
        if(await yearCount.nth(i).innerText()===targetYear)
        {
            await yearCount.nth(i).click();
            break;
        }
    }
    
    const selectDate = page.getByRole("gridcell",{name:"Choose Wednesday, August 15th, 2029",exact:true});
    await selectDate.click();
    const targetTime ="19:00";
    const timePicker = page.locator(".react-datepicker__time-list li");
    const totalTimeCount = await timePicker.count();
    await timePicker.filter({
        hasText:/^19:00$/
    }).click();
    // for(let i=0;i<totalTimeCount;i++)
    // {
    //     if(await timePicker.nth(i).innerText() ===  targetTime)
    //     {
    //         await timePicker.nth(i).click();
    //         break;
    //     }
    // }
  await expect(dateAndTime).toHaveValue(expectedValue);
});