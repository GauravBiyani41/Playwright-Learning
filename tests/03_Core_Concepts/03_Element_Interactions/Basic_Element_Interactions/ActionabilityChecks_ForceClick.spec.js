/*
What are Actionability Checks?
Professional interview-ready definition
Actionability checks are automatic checks performed by Playwright before interacting
 with a web element to ensure that the element is ready for the requested action.

Playwright automatically waits for the relevant checks to pass before performing the
 action. If the required conditions are not satisfied within the applicable timeout,
  the action fails.
*/
import {test, expect} from '@playwright/test';

test.use(
    {
        headless:false,
        launchOptions:
        {
            slowMo:3000
        }
    }
)

test('Verify automatic waiting for an enabled button', async ({page}) => {

    await page.setContent(`

        <button id="submit" disabled
            onclick="this.textContent='Submitted'">
            Submit
        </button>

        <script>
            setTimeout(() => {
                document.getElementById('submit').disabled = false;
            }, 3000);
        </script>

    `);

    const submitButton = page.locator('#submit');

    await submitButton.click();

    await expect(submitButton).toHaveText('Submitted');

});