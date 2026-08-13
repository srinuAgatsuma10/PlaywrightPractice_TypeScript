/*
1) page.getByRole() to locate by explicit and implicit accessibility attributes.
2) page.getByText() to locate by text content.
3) page.getByLabel() to locate a form control by associated label's text.
4) page.getByPlaceholder() to locate an input by placeholder.
5) page.getByAltText() to locate an element, usually image, by its text alternative.
6) page.getByTitle() to locate an element by its title attribute.
7) page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured)
*/

import {test, expect, Locator} from "@playwright/test"

test("Playwright Inbuilt Locators", async ({page}) =>{
    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html")

    // Locate getByRole
    await page.getByRole('textbox', {name : 'Username:'}).fill("Monkey D Luffy");
    
    // Locate getByText
    let text:Locator = page.getByText("List item 1");
    await expect(text).toBeVisible();

    // Locate getByLabel
    await page.getByLabel("Email Address:").fill("luffy@test.com")
   
    // Locate getByPlaceholder
    await page.getByPlaceholder("Enter your full name").fill("Roronoa Zoro")

    // Locate getByAltText()
    let image:Locator = page.getByAltText("logo image")
    await expect(image).toBeVisible();

    //Locate getByTitle()
    let button:Locator = page.getByTitle("Click to save your changes")
    if(await button.isEnabled()){
        await button.click()
    }

    // Locate getByTestId
   await page.getByTestId("footer-button").click()

})