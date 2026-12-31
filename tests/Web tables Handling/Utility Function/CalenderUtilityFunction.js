import {test,expect} from "@playwright/test";
 
export default async function calendarUtility(month,targetYear,day,targetTime,page)
{

    const dateAndTime = page.locator("#dateAndTimePickerInput");
   
    await dateAndTime.click();
    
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
    
    const selectDate = page.locator(
    ".react-datepicker__day:not(.react-datepicker__day--outside-month)"
).filter({
    hasText: new RegExp(`^${day}$`)
});
    await selectDate.click();
   
    const timePicker = page.locator(".react-datepicker__time-list li");
    const totalTimeCount = await timePicker.count();
     // for(let i=0;i<totalTimeCount;i++)
    // {
    //     if(await timePicker.nth(i).innerText() ===  targetTime)
    //     {
    //         await timePicker.nth(i).click();
    //         break;
    //     }
    // }
    await timePicker.filter({
        hasText:targetTime
    }).click();
   
}