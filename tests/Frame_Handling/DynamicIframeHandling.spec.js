import { test, expect } from '@playwright/test';

test.use({
    headless: false,
    launchOptions: {
        slowMo: 1000
    }
});

test("Verify dynamically loaded iframe", async ({ page }) => {

    await page.setContent(`
        <button id="loadFrame">Load Frame</button>

        <script>
            document.getElementById("loadFrame")
                .addEventListener("click", () => {

                    setTimeout(() => {

                        const frame = document.createElement("iframe");

                        frame.id = "dynamicFrame";

                        frame.srcdoc =
                            '<input id="username" type="text">';

                        document.body.appendChild(frame);

                    }, 2000);
                });
        </script>
    `);

    const frame = page.frameLocator("#dynamicFrame");

    await page.getByRole("button", {
        name: "Load Frame"
    }).click();

    await frame.locator("#username").fill("Gaurav");

    await expect(frame.locator("#username"))
        .toHaveValue("Gaurav");

});