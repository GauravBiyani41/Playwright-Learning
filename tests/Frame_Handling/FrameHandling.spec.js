import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify frame identification and retrieval", async ({ page }) => {

    await page.goto(
        "https://the-internet.herokuapp.com/nested_frames"
    );

    const mainframe = page.mainFrame();
    console.log("Url is ",mainframe.url());
    console.log("name is",mainframe.name());

    const allframes = page.frames();
    console.log("Total frames are ",allframes.length);
    for(let frame of allframes)
    {
        console.log("name of the frame is ",frame.name());
    }
    const frameBasedonName = page.frame({
        name:"frame-middle"
    })
   console.log("specific frame is ",frameBasedonName.name(),'and url is',frameBasedonName.url());
   const framebasedonURL = page.frame({
    url:/frame_middle/
   });
console.log("specific frame name based on url is ",framebasedonURL.name())
});