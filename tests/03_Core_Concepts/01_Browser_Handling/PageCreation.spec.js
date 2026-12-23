import { test, chromium, expect } from '@playwright/test';

test('Creating page directly from browser', async () => {

    const browser = await chromium.launch({
        headless: false
    });

    const page = await browser.newPage();

    await page.goto('https://example.com/');

    await expect(page).toHaveTitle('Example Domain');

    await page.close();

    await browser.close();

});