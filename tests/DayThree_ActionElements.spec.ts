import {test,expect,Locator} from "@playwright/test"

// Handling Inout Box
test("Validate the Input Box", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com")
    const inputBox:Locator = page.locator("#name")

    await inputBox.fill("Monkey D Luffy")
    console.log(await inputBox.inputValue())
    expect(await inputBox.getAttribute("maxlength")).toEqual("15");     // Get Attribute of inputbox
})

// Handling Radio Buttons
test.only("Validate the Check Box", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com")
    
    const radioBtn:Locator = page.getByLabel('Male', { exact: true })
    if(await radioBtn.isChecked()){
        await radioBtn.check()
    }
    
    expect(radioBtn.isChecked())
})