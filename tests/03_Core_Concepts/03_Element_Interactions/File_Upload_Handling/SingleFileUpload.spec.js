/*

1. What is File Upload Handling?

File upload handling in Playwright is the process of selecting a file from the 
local system and attaching it to a web application's file input element 
programmatically.

Playwright provides the setInputFiles() method to select files directly through 
an HTML file input without manually interacting with the operating system's file 
selection dialog.

Real-world examples
- Uploading a resume on a job portal.
- Uploading a profile picture.
- Uploading a PDF document.
- Uploading an Excel file for bulk data processing.
- Uploading prescription images in an e-commerce eyecare application, similar 
to your project experience.

What is the setInputFiles() method?
Professional interview answer:

The setInputFiles() method in Playwright is used to set one or more files on an
HTML file input element by providing file paths or file payloads.

It allows us to automate file selection without manually opening and interacting 
with the native file chooser dialog.

Syntax
await locator.setInputFiles("FilePath");


Example
const fileInput = page.locator("#uploadFile");

await fileInput.setInputFiles("sample.txt");

5. Absolute Path vs Relative Path
Method 1: Absolute file path
Using your Windows environment:
await fileInput.setInputFiles(
    "D:/Playwright Learning/test-data/sample.txt"
);


Alternatively, using escaped backslashes:
await fileInput.setInputFiles(
    "D:\\Playwright Learning\\test-data\\sample.txt"
);


Method 2: Relative file path
await fileInput.setInputFiles("test-data/sample.txt");
*/

import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify single file upload", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/upload");
    const fileInput = page.locator("#file-upload");
    await fileInput.setInputFiles("test-data/Sample.txt");
    const fileUpload=page.locator("#file-submit");
    await fileUpload.click();
    const fileUploaded =page.getByRole("heading",{name:"File Uploaded!"});
    await expect(fileUploaded).toHaveText("File Uploaded!");
    await expect(fileUploaded).toBeVisible();
    const fileNameDisplaying = page.locator('#uploaded-files');
    await expect(fileNameDisplaying).toHaveText("Sample.txt");
    await expect(fileNameDisplaying).toBeVisible();

});