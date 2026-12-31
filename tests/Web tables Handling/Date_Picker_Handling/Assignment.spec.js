import{test,expect} from"@playwright/test";
import calendarUtility from "../Utility Function/CalenderUtilityFunction.js";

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
   
    const month="May";
    const targetYear="2030";
    const day = "31";
    const targetTime = "17:00"
    const expectedValue = "May 31, 2030 5:00 PM";
     
    await calendarUtility(month,targetYear,day,targetTime,page);
    
    await expect(page.locator("#dateAndTimePickerInput")).toHaveValue(expectedValue);
  
});