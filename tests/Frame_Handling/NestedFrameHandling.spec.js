import{test,expect} from "@playwright/test";

test.use(
    {
        headless:false,
        launchOptions:
        {
            slowMo:2000

        }
    }
);

test("Verify the nested frames",async ({page})=>
{
    //Nesting the frame using page.frameLocator()
   await page.goto("https://the-internet.herokuapp.com/nested_frames");
    const frameLocator = page.frameLocator("//frame[@name='frame-top']")
                         .frameLocator("//frame[@name='frame-middle']")
                         .locator("#content")

    await expect(frameLocator).toHaveText("MIDDLE");

//     //Using the page.frame();
    const frameLocator1 = page.frame(
        {
            name:"frame-right"
        }
    );
    let frameName=frameLocator1.name();
    expect(frameName).toBe("frame-right");
    
    const rightFrame = page.frame({
        name:"frame-right"
    })
    const parentFrame = rightFrame.parentFrame();
    console.log(parentFrame.name());

    const bottomFrame = page.frame({
        name:"frame-bottom"
    })
    const parentFrame2 = bottomFrame.parentFrame();
    console.log("Parent of the parenet frame 2 is ",parentFrame2.name());

    const topFrame = page.frame({
        name:"frame-top"
    })
    console.log("length of the child frames is ",topFrame.childFrames().length);

    for(const frame of topFrame.childFrames())
    {
        console.log(frame.name());
    }
    expect(topFrame.childFrames().length).toBe(3);
});