import {test,expect,Locator} from "@playwright/test"

// Handling Inout Box
test("Validate the Input Box", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    const inputBox:Locator = page.locator("#name")

    await inputBox.fill("Monkey D Luffy")
    console.log(await inputBox.inputValue())
    expect(inputBox.getAttribute("maxlength")).toEqual("Monkey D Luffy");
})