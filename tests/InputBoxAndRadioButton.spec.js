import {test, expect} from "@playwright/test";

test("Input Box and Radio Button", async ({page}) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    const inputBox = await page.locator("//input[@id='autocomplete']");
    await expect(inputBox).toBeVisible();
    await expect(inputBox).toBeEnabled();
    await expect(inputBox).toBeEditable();
    await expect(inputBox).toBeEmpty();
    await inputBox.fill("Ind");
    await page.locator("//li /div[text()='India']").click();
    await expect(inputBox).toHaveValue("India");

    await page.waitForTimeout(2000);

    const radioButton = await page.locator("//input[@value='radio2']");
    await expect(radioButton).toBeVisible();
    await expect(radioButton).toBeEnabled();
    await expect(radioButton).not.toBeChecked();
    await radioButton.check();
    await expect(radioButton).toBeChecked();
    await expect(radioButton.isChecked()).toBeTruthy();
    await expect(await page.locator("//input[@value='radio1']").isChecked()).toBeFalsy();

    await page.waitForTimeout(2000);

});