import { test, expect } from '@playwright/test';

test.use({
    headless: false
});

test("Verify auto-waiting mechanism", async ({ page }) => {

    await page.setContent(`
        <button id="submit" disabled>Submit</button>

        <p id="message"></p>

        <script>
            const button = document.getElementById("submit");

            setTimeout(() => {
                button.disabled = false;
            }, 3000);

            button.addEventListener("click", () => {
                document.getElementById("message").textContent =
                    "Submitted Successfully";
            });
        </script>
    `);

    const submitButton = page.locator("#submit");

    const startTime = Date.now();

    // Playwright automatically waits until enabled
    await submitButton.click();

    const endTime = Date.now();

    console.log(
        "Time taken:",
        endTime - startTime,
        "milliseconds"
    );

    await expect(page.locator("#message"))
        .toHaveText("Submitted Successfully");

});