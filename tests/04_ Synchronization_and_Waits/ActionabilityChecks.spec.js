import { test, expect } from '@playwright/test';

test.use({
    headless: false
});

test("Verify receives events actionability check", async ({ page }) => {

    await page.setContent(`
        <button id="submit">Submit</button>

        <p id="message"></p>

        <div id="overlay" style="
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.3);
            z-index: 1000;
        "></div>

        <script>
            setTimeout(() => {
                document.getElementById("overlay").remove();
            }, 3000);

            document.getElementById("submit")
                .addEventListener("click", () => {
                    document.getElementById("message").textContent =
                        "Submitted Successfully";
                });
        </script>
    `);

    const submitButton = page.locator("#submit");

    await expect(submitButton).toBeVisible();

    // Automatically waits for the overlay to disappear
    await submitButton.click();

    await expect(page.locator("#message"))
        .toHaveText("Submitted Successfully");

});