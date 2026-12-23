import{test,expect} from '@playwright/test';

test("Retrieve default viewport size",async ({page})=>
{
    await page.goto("https://www.amazon.com/");
    const viewport = page.viewportSize();
    console.log("Viewport size is ",viewport);
    console.log("viewport width is ",viewport.width);
    console.log("viewport height is",viewport.height);

})