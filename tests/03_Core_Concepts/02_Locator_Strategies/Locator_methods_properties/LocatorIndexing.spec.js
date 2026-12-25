/*
Playwright uses zero-based indexing, just like JavaScript arrays.
*/import { test, expect } from '@playwright/test';
test.use(
    {
        headless:false,
      launchOptions:{
        slowMo:3000
      }
    }
)

test("Verifying Locator Based Indexing ",async({page})=>
{
    await page.goto("https://www.amazon.in/");
    const categories = page.locator("#nav-xshop-container ul li a");
    const totalCategories =await categories.count();
    console.log("Total Categories is ",totalCategories);
    console.log("Text content of the first element is ",await categories.first().textContent());
    console.log("Inner text content of the last element is ",await categories.last().innerText());
    console.log("5th element text is ",await categories.nth(4).textContent());
    console.log("using negtaitve based indexing ",await categories.nth(-1).innerText());
}); 