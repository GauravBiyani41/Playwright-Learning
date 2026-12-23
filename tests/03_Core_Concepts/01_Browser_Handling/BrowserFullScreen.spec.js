import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    viewport: null,

    deviceScaleFactor: [
        async ({}, use) => use(undefined),
        { scope: 'test' }
    ],

    launchOptions: {
        args: ['--start-fullscreen'],
        slowMo: 1000
    }
});

test("Launching browser in full screen", async ({ page }) => {

    await page.goto("https://example.com/");

    await expect(page).toHaveTitle("Example Domain");

});