import {test ,expect} from '@playwright/test';
test.use(
    {
        headless:false,
        viewport : 
        {
            width:1210,
            height:700
        },
        launchOptions:
        {
            slowMo:1000
            
        }
    }
);

test("Verify different viewport settings",async({page}) =>
{
    console.log("Initial view port size is ",page.viewportSize())
    expect(page.viewportSize()).toEqual(
        {
            width:1210,
            height:700
        }
    );
  await page.goto("https://www.amazon.com/");
  await page.setViewportSize(
        {

            
                width:1000,
                height:400
            
        }
    )
console.log("new viewport size is now ",page.viewportSize());
    

});