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

test("Verify downloaded file information and download status", async({page})=>
{
  await page.goto("https://the-internet.herokuapp.com/download");
  const dowloadSampleFile = page.getByRole("link", {
    name : "sample.txt",
    exact:true
  });
  const [download] = await Promise.all( [
  page.waitForEvent("download"),
  dowloadSampleFile.click()
  ]
);
 
  console.log('Downloaded file name is ',download.suggestedFilename());
  expect(download.suggestedFilename()).toBe("sample.txt");

  const status = await download.failure();
  console.log("Status of the file downloaded is ",status);
  expect(status).toBeNull();

  console.log("Url of the downloaded file is ",download.url());
  const filePath = await download.path();
  console.log("File path is ",filePath);
})