import { test, expect } from '@playwright/test';

test("Verify request and response using explicit waits", async ({ page }) => {

    const requestPromise = page.waitForRequest(
        "**/dropdown"
    );

    const responsePromise = page.waitForResponse(
        "**/dropdown"
    );

    await page.goto(
        "https://the-internet.herokuapp.com/dropdown"
    );

    const request = await requestPromise;
    const response = await responsePromise;

    // Request validation
    console.log("Request URL:", request.url());
    console.log("Request Method:", request.method());

    expect(request.method()).toBe("GET");

    // Response validation
    console.log("Response Status:", response.status());

    expect(response.status()).toBe(200);
    expect(response.ok()).toBe(true);

});