import{test,expect} from "@playwright/test";
import path from "node:path"

test.use({
    headless:false,
    launchOptions:{
        slowMo:2000
    }
})

test("Verify saving downloaded file at specified location",async ({page}) =>
{

    await page.goto("https://the-internet.herokuapp.com/download");
    const sampleFileDownload = page.getByRole("link",{name:"sample.pdf",exact:true});
    const [download] = await Promise.all([
        page.waitForEvent("download"),
        sampleFileDownload.click()
    ])
    const status = await download.failure();
    expect(status).toBeNull();
    const fileName = download.suggestedFilename();
    //const filePath = await download.saveAs(`./downloads/${fileName}`);
    expect(fileName).toBe("sample.pdf");
    const filePath1 = path.join("downloads",fileName);
    await download.saveAs(filePath1);
    console.log('File path is ',filePath1);

})