/*
5. Can we remove only one selected file?
Yes, we can achieve the desired selection by replacing the entire file list with the files we want to retain.
await fileInput.setInputFiles([
    "test-data/Sample.txt",
    "test-data/SampleFile.txt"
]);


Suppose we want to keep only Sample.txt.
await fileInput.setInputFiles("test-data/Sample.txt");

*/

import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify multiple file selection", async ({ page }) => {

    await page.setContent(`
        <input type="file" id="uploadFiles" multiple>
    `);

    const fileInput = page.locator("#uploadFiles");
    await fileInput.setInputFiles(
        [
            "test-data/Sample.txt",
            "test-data/SampleFile.txt"
        ]
    );
    const count = await fileInput.evaluate(element =>element.files.length);
    console.log("count of the files are ",count);
    //Retrieve file Names selected
    const fileNames = await fileInput.evaluate(
    element => Array.from(element.files).map(file => file.name)
);

console.log(fileNames);
   expect(count).toBe(2);

   await fileInput.setInputFiles([]);
   const newCount = await fileInput.evaluate(element =>element.files.length);
   console.log("New count is ",newCount);
   expect(newCount).toBe(0);

});