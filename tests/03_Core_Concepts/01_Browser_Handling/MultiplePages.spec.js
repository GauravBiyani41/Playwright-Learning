import {test,expect} from '@playwright/test';

test("Handling multiple pages ",async({context}) =>
{
    const page1 = await context.newPage();
    const page2 = await context.newPage();
    const page3 = await context.newPage();

    await page1.goto("https://www.amazon.com/");

    await page2.goto("https://example.com/");

    await page3.goto("https://playwright.dev/");

    console.log("total number of pages opened are ",context.pages().length);
    await expect(context.pages().length).toBe(3);
    await page2.close();
    await expect(context.pages().length).toBe(2);
    await expect(page1.isClosed()).toBe(false);
    await expect(page2.isClosed()).toBe(true);
    await expect(page3.isClosed()).toBe(false);
    console.log("Is page1 is closed ?",page1.isClosed());
})