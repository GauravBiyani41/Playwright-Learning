import {test ,chromium,firefox,webkit} from '@playwright/test';

test("Launching chromium manually",async ()=>
{
    const chromiumBrowser = await chromium.launch({
        headless: true
    });
    
   await chromiumBrowser.close();

})

test("Launching firefox browser manually ",async ()=>
{
    const firefoxBrowser = await firefox.launch(
        {
            headless : false
        }

    );
   await firefoxBrowser.close();
})

test("Launching safari browser manually ",async ()=>
{
    const safariBrowser = await webkit.launch({
        headless : false
    });
    await safariBrowser.close();
})