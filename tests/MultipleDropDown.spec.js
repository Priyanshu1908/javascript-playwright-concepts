const {test, expect} = require("@playwright/test");

test("Multiple Dropdowns", async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const colorsDropdown = await page.locator("#colors");

    await page.selectOption("#colors", ['Red', 'Green', 'Yellow']);

    await page.waitForTimeout(2000);

    const dropdownOptions = await page.locator("#colors option");
    const count = await dropdownOptions.count();
    console.log("Dropdown count: " + count);
    await expect(dropdownOptions).toHaveCount(count);

    const dropdownValues = await page.$$("#colors option");
    console.log("Dropdown values: " + dropdownValues.length);
    await expect(dropdownValues.length).toBe(count);

    const colors = await page.locator("#colors").textContent();
    console.log("Dropdown colors: " + colors);
    await expect(colors.includes("Red")).toBeTruthy();
    await expect(colors.includes("Black")).toBeFalsy();

});