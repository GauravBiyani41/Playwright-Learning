import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.amazon.com/');
  await page.getByRole('combobox', { name: 'Search Amazon' }).click();
  await page.getByRole('combobox', { name: 'Search Amazon' }).fill('mobile');
  await page.getByRole('combobox', { name: 'Search Amazon' }).press('Enter');
  await expect(page.getByRole('combobox', { name: 'Search Amazon' })).toHaveValue('mobile');
  await page.getByRole('link', { name: 'Apple iPhone 14, 128GB,' }).click();
  await page.goto('https://www.amazon.com/Apple-iPhone-14-128GB-Midnight/dp/B0BN72FYFG/ref=sr_1_2?crid=Y28JGJZ0X9ZX&dib=eyJ2IjoiMSJ9.xzQlha6Mws7din2-1ue3ArEdhOL8It683AmAUGiq8I-PBPnzAvF3aKDb1aLK-w2pog9sDBsz2RchYg9h3_hecRI5q_zx6BnDQr2WbV6jjVBImQFeH1kVJgmgROqc_Gzh60MnOEJpoapRxq_OyI0lRhDyh3CwWUR1bmjn71-rO_-5P0FLVlp08_0uk8ujZHVD3PlQcl05mSCtkcUZ4ViBaTLmrsYN03qXowU-9SET3iD0QenYoIDo3vchFsfbK8srjkqG9I3z63HBkbp4lq8ig_A2KOYPn_y2vUNxUjexIyY.T7oYajVf_xfbaB3A74dO7BATuHquwc4AMSejY3yFYHc&dib_tag=se&keywords=mobile&qid=1797960889&sprefix=mobil%2Caps%2C341&sr=8-2&th=1');
  await expect(page.locator('#title')).toContainText('Apple iPhone 14, 128GB, Midnight - Unlocked (Renewed)');
  await page.goto('https://www.amazon.com/Apple-iPhone-14-128GB-Midnight/dp/B0BN72FYFG/ref=sr_1_2?crid=Y28JGJZ0X9ZX&dib=eyJ2IjoiMSJ9.xzQlha6Mws7din2-1ue3ArEdhOL8It683AmAUGiq8I-PBPnzAvF3aKDb1aLK-w2pog9sDBsz2RchYg9h3_hecRI5q_zx6BnDQr2WbV6jjVBImQFeH1kVJgmgROqc_Gzh60MnOEJpoapRxq_OyI0lRhDyh3CwWUR1bmjn71-rO_-5P0FLVlp08_0uk8ujZHVD3PlQcl05mSCtkcUZ4ViBaTLmrsYN03qXowU-9SET3iD0QenYoIDo3vchFsfbK8srjkqG9I3z63HBkbp4lq8ig_A2KOYPn_y2vUNxUjexIyY.T7oYajVf_xfbaB3A74dO7BATuHquwc4AMSejY3yFYHc&dib_tag=se&keywords=mobile&qid=1797960889&sprefix=mobil%2Caps%2C341&sr=8-2&th=1');
  
});