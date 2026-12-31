import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify frame identification using frameLocator", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/nested_frames");
    const topframe=page.frameLocator('//frame[@name="frame-top"]');

    const middleFrame=topframe.frameLocator("//frame[@name='frame-middle']");
    const middleText=middleFrame.locator("//div[@id='content']");
    await expect(middleText).toHaveText("MIDDLE");

});