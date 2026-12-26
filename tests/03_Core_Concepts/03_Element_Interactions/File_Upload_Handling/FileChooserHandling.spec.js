/*
However, in real-world applications, we sometimes see only a button such as:
- Upload Resume
- Choose Profile Picture
- Attach Document
- Browse Files
Clicking this button opens the operating system's file selection dialog.
Upload Resume
Hidden file input vs unavailable file input
This distinction is important for your review.

Scenario 1: File input exists but is hidden
<input type="file" id="uploadFile" hidden>

<button onclick="document.getElementById('uploadFile').click()">
    Upload File
</button>


Although the file input is hidden, it exists in the DOM.

We can directly use:
await page.locator("#uploadFile")
          .setInputFiles("test-data/Sample.txt");


We do not need to make the input visible or click the button first.

Scenario 2: File input is created dynamically or cannot be directly identified
In this situation, we can capture the filechooser event when clicking the Upload button.
page.waitForEvent("filechooser");


Then select the file using:
fileChooser.setFiles();


Scenario	Recommended approach
Visible file input is available	setInputFiles()
Hidden file input is available in DOM	setInputFiles()
File input is dynamically created	File chooser event
Native file selection dialog opens	File chooser event


*/

import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify file selection using file chooser event", async ({ page }) => {

    await page.setContent(`
        <button id="uploadBtn">Upload File</button>

        <script>
            document.querySelector("#uploadBtn").onclick = () => {

                const input = document.createElement("input");

                input.type = "file";
                input.id = "uploadFile";

                document.body.appendChild(input);

                input.click();
            };
        </script>
    `);

    const uploadButton = page.getByRole("button", {
        name: "Upload File"
    });

    // Register event wait

    const fileChooserPromise = page.waitForEvent("filechooser");
    await uploadButton.click();
    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles("test-data/Sample.txt");

     const fileInput = page.locator("#uploadFile");
     const fileName = await fileInput.evaluate(element =>element.files[0].name);
     await expect(fileName).toBe("Sample.txt");

});