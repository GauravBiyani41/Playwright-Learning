import{test,expect} from "@playwright/test";
test.use(
    {
        headless:false,
        launchOptions:
        {
            slowMo:2000
        }
    }
);

test("Verify file download using download event", async({page})=>
{
  await page.goto("https://the-internet.herokuapp.com/download");
  const dowloadSampleFile = page.getByRole("link", {
    name : "sample.txt",
    exact:true
  });
  const downloadPromise = page.waitForEvent("download");
  await dowloadSampleFile.click();
  const download =await downloadPromise;
  console.log('Downloaded file name is ',download.suggestedFilename());
  expect(download.suggestedFilename()).toBe("sample.txt")
})