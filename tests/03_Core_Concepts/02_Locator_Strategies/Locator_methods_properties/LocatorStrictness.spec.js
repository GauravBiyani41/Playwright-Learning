import { test, expect } from '@playwright/test';
test.use(
    {
      launchOptions:{
        slowMo:4000
      }


    }
)
test('Verify locator strictness', async ({ page }) => {

    await page.setContent(`
        <button>Login</button>
        <button>Register</button>
        <button>Logout</button>
    `);

    const buttons = page.locator('button');

    await expect(buttons.count()).toHaveCount(3);

   // await buttons.click();
});