import {test, expect} from "@playwright/test";

test("Assertions", async ({page}) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    await expect(page).toHaveURL("https://rahulshettyacademy.com/AutomationPractice/");

    await expect(page).toHaveTitle("Practice Page");
    // soft assertion, test will continue even if this fails
    // await expect.soft(page).toHaveTitle("Practice Page");

    await expect(page.locator("//img[@class='logoClass']")).toBeVisible();

    await expect(page.locator("//select[@id='dropdown-class-example']")).toBeEnabled();

    const radioButton = page.locator("//input[@value='radio1']");
    await radioButton.click();
    await expect(radioButton).toBeChecked();

    const checkBox = page.locator("//input[@id='checkBoxOption1']");
    await checkBox.check();
    await expect(checkBox).toBeChecked();

    const textBox = page.locator("//input[@id='autocomplete']");
    await expect(textBox).toHaveAttribute("type", "text");

    const windowButton = page.locator("//button[@id='openwindow']");
    await expect(windowButton).toHaveText("Open Window");

    const openTabButton = page.locator("//a[normalize-space()='Open Tab']");
    await expect(openTabButton).toContainText("Tab");

    const alertTextBox = page.locator("//input[@id='name']");
    await alertTextBox.fill("Test");
    await expect(alertTextBox).toHaveValue("Test");

    const dropdown = page.locator("//select[@id='dropdown-class-example'] /option");
    const count = await dropdown.count();
    console.log("Dropdown count: " + count);
    await expect(dropdown).toHaveCount(count);
    await expect(dropdown).not.toHaveCount(count + 1);

    await page.waitForTimeout(2000);

});