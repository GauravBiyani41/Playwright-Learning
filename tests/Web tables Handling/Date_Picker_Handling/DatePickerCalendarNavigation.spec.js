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
    const datePicker = page.locator("#dateAndTimePickerInput");
    await datePicker.click();
    const selectedMonth=page.locator(".react-datepicker__current-month");
    const nextButton = page.getByRole("button",{
        name:"Next Month"
    })
    const targetMonthYear = "March 2027";
    for(let i=0;i<24;i++)
    {
        if(await selectedMonth.innerText() === targetMonthYear)
        {
            break;
        }
        await nextButton.click();
    }

    await expect(selectedMonth).toHaveText(targetMonthYear);
    await page.getByRole("gridcell",{name:"Choose Monday, March 15th, 2027",exact:true}).click();

  await expect(datePicker).toHaveValue(/March 15, 2027/);
  console.log(await datePicker.inputValue());
});
