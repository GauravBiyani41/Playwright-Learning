import {test,expect} from"@playwright/test";
test.use({
    headless:false,
    launchOptions:
    {
        slowMo:1000
    }
})

test("Verify attached and detached element states",async({page})=>
{
  await page.goto(
        "https://the-internet.herokuapp.com/add_remove_elements/"
    );

  const addButton = page.getByRole("button",{
    name:"Add Element",
    exact:true
  })
  const deleteButton = page.getByRole("button",{
    name:"Delete",
    exact:true
  })
  await expect(addButton).toBeAttached();
  await expect(deleteButton).not.toBeAttached();
  await expect(deleteButton).toBeHidden();
  await addButton.click();
  await expect(deleteButton).toBeVisible();
  await expect(deleteButton).toBeAttached();
  await deleteButton.click();

await expect(deleteButton).not.toBeAttached();

await expect(deleteButton).toBeHidden();
})