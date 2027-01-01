import {test,expect} from "@playwright/test";
import path from "node:path";
import fs from "node:fs";

test.use({
    headless:false,
    launchOptions:{
        slowMo:2000
    }
})

test("Verify downloaded file existence and size", async({page})=>
{
 await page.goto("https://the-internet.herokuapp.com/download");
 const fileDownload = page.getByRole("link",{
    name:"textfile.txt",
    exact:true
 })

 const [download] = await Promise.all([
    page.waitForEvent("download"),
    fileDownload.click()
 ]);

const fileName = download.suggestedFilename();
const filepath = path.join("downloads",fileName);
await download.saveAs(filepath);
console.log('File path is ',filepath);
expect(fileName).toBe("textfile.txt");
console.log("Url of the file is ",download.url());
console.log("Status of the file is ",await download.failure());
expect(await download.failure()).toBeNull();

const fileExist = fs.existsSync(filepath);
expect(fileExist).toBe(true);

const fileStat = fs.statSync(filepath);
expect(fileStat.isFile()).toBe(true);
expect(fileStat.size).toBeGreaterThan(0);

console.log('Size of the file is ',fileStat.size);

})