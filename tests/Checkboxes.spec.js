import {test, expect} from "@playwright/test";

test("Checkboxes", async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const checkBox1 = await page.locator("//label[normalize-space()='Monday']");
    await expect(checkBox1).toBeVisible();
    await expect(checkBox1).toBeEnabled();
    await expect(checkBox1).not.toBeChecked();
    await checkBox1.check();
    await expect(checkBox1).toBeChecked();
    await expect(checkBox1.isChecked()).toBeTruthy();

    await page.waitForTimeout(2000);

    const checkboxes = page.locator("//div /input[@type='checkbox']");
    const count = await checkboxes.count();
    console.log("Checkbox count: " + count);

    for (let i = 0; i < count; i++) {
        const checkbox = checkboxes.nth(i);
        const value = await checkbox.getAttribute("value");
        console.log("Checkbox value: " + value);

        if (value === "tuesday" || value === "wednesday") {
            await checkbox.check();
            await expect(checkbox).toBeChecked();
        }
    }

    await page.waitForTimeout(2000);

});