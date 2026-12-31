import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify multiple frame navigation", async ({ page }) => {

    await page.goto(
        "https://the-internet.herokuapp.com/nested_frames"
    );

    const topframe = page.frameLocator("frame[name='frame-top']");
    const leftframe = topframe.frameLocator("frame[name='frame-left']") ;
    const middleframe =topframe.frameLocator("frame[name='frame-middle']");
    const rightframe=topframe.frameLocator("frame[name='frame-right']");
    const bottomframe=page.frameLocator("frame[name='frame-bottom']");

    await expect(leftframe.locator("body")).toHaveText("LEFT");
    await expect(middleframe.locator("#content")).toHaveText("MIDDLE");
    await expect(rightframe.locator("body")).toHaveText("RIGHT");
    await expect(bottomframe.locator("body")).toHaveText("BOTTOM");
     await expect(leftframe.locator("body"))
        .toHaveText("LEFT");
});