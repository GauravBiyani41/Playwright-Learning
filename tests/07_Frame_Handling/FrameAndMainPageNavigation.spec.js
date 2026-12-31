import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify interactions between frames and main page", async ({ page }) => {
await page.goto("https://the-internet.herokuapp.com/iframes_advanced");
const iframe1 = page.frameLocator("#sandboxed-frame");
const iframe2=page.frameLocator("#srcdoc-frame");
const iframeSandBox= iframe1.locator("//button[text()='Send a message to the page']");
const srcdocIframe= iframe2.locator("#srcdoc-input");

await iframeSandBox.click();
const stateChangeMessage = iframe1.locator("//button[text()='Message sent']");
await expect(stateChangeMessage).toHaveText("Message sent");

const heading = page.locator("//h3");
await expect(heading).toHaveText("Advanced Iframes");

await srcdocIframe.fill("Entered text");
await expect(srcdocIframe).toHaveValue("Entered text");

});