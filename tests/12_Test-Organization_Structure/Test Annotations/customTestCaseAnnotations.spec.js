import {test,expect} from "@playwright/test";

test("Custom test cases annotation ",
    {
        annotation:
        {
            type:"Test case ID _0001",
            description:"TC_001"
        }
    },
    async({page})=>
    {
     await page.goto("https://the-internet.herokuapp.com/");
     await expect(page).toHaveTitle("The Internet");
    }
    
);