import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.amazon.com/');
  await page.getByRole('searchbox', { name: 'Search Amazon' }).click();
  await page.getByRole('searchbox', { name: 'Search Amazon' }).fill('mobile');
  await page.getByRole('searchbox', { name: 'Search Amazon' }).press('Enter');
  await page.getByRole('link', { name: 'Apple iPhone 14, 128GB,' }).click();
  await page.goto('https://www.amazon.com/Apple-iPhone-14-128GB-Midnight/dp/B0BN72FYFG/ref=sr_1_3?crid=2G6Y4K50W7ONP&dib=eyJ2IjoiMSJ9.GQspsXsFK1IaR9j8bhgB7PoMmut_LEgiVF8r0y9gFAiPBPnzAvF3aKDb1aLK-w2pog9sDBsz2RchYg9h3_hecRI5q_zx6BnDQr2WbV6jjVCIzfCr-11apWHZSUTRvm3RFbg_mXhUt82S8QLD-5Huv2DPXUaWx9c4GtKvafLsOFq5P0FLVlp08_0uk8ujZHVDnEeuRTWA-vPfP8xpN5oZ60n5csNP20mqzueIc_U3uD3Z6z1Mn7zleYXOWfCD91Lo2YOcYPpFnTRpSQI-iGxO7Qsjj46g8aL6adqGnBt5pXM.yDueMZcS_qxfs4aU_1LFg53gOmauYM5sOeU3gy2xQns&dib_tag=se&keywords=mobile&qid=1797951367&sprefix=mobile%2Caps%2C293&sr=8-3');
  await page.goto('https://www.amazon.com/Apple-iPhone-14-128GB-Midnight/dp/B0BN72FYFG/ref=sr_1_3?crid=2G6Y4K50W7ONP&dib=eyJ2IjoiMSJ9.GQspsXsFK1IaR9j8bhgB7PoMmut_LEgiVF8r0y9gFAiPBPnzAvF3aKDb1aLK-w2pog9sDBsz2RchYg9h3_hecRI5q_zx6BnDQr2WbV6jjVCIzfCr-11apWHZSUTRvm3RFbg_mXhUt82S8QLD-5Huv2DPXUaWx9c4GtKvafLsOFq5P0FLVlp08_0uk8ujZHVDnEeuRTWA-vPfP8xpN5oZ60n5csNP20mqzueIc_U3uD3Z6z1Mn7zleYXOWfCD91Lo2YOcYPpFnTRpSQI-iGxO7Qsjj46g8aL6adqGnBt5pXM.yDueMZcS_qxfs4aU_1LFg53gOmauYM5sOeU3gy2xQns&dib_tag=se&keywords=mobile&qid=1797951367&sprefix=mobile%2Caps%2C293&sr=8-3&th=1');
  await expect(page.getByRole('heading', { name: 'Apple iPhone 14, 128GB,' }).locator('#productTitle')).toBeVisible();
  await expect(page.locator('#title')).toContainText('Apple iPhone 14, 128GB, Midnight - Unlocked (Renewed)');
  await page.getByRole('searchbox', { name: 'Search Amazon' }).click();
  await expect(page.getByRole('searchbox', { name: 'Search Amazon' })).toHaveValue('mobile');
});