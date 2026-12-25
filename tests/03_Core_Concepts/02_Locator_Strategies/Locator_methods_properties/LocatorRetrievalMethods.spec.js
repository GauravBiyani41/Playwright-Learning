import { test, expect } from '@playwright/test';
test.use(
    {
        headless:false,
      launchOptions:{
        slowMo:3000
      }
    }
)

test("Retrieving element Information",async({page})=>
{
    await page.goto("https://www.amazon.in/");

    const searchBox = page.locator("#twotabsearchtextbox");
    await searchBox.fill("Laptop");
    console.log(await searchBox.inputValue());
    console.log("value of id",await searchBox.getAttribute('id'));
    console.log("value of aria-label",await searchBox.getAttribute('aria-label'));
    console.log("value of placeholder",await searchBox.getAttribute('placeholder'));
    
    const mobiles = page.locator("#nav-xshop-container ul li:nth-of-type(1) a");
    console.log(await mobiles.textContent());
    console.log(await mobiles.innerText());
    
})