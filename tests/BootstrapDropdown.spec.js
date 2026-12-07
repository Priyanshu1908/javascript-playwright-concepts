import {test, expect} from "@playwright/test";

test("Bootstrap Dropdown", async ({page}) => {

    await page.goto("https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/");

    await page.locator("#justAnInputBox").click();

    const dropdownOptions = await page.locator("//input[@id='justAnInputBox'] /parent :: div /following-sibling :: div /ul /li /span /input");

    const count = await dropdownOptions.count();
    console.log("Dropdown count: " + count);
    await expect(dropdownOptions).toHaveCount(count);

    const dropdownValues = await page.$$("//input[@id='justAnInputBox'] /parent :: div /following-sibling :: div /ul /li /span /input");
    console.log("Dropdown values: " + dropdownValues.length);
    await expect(dropdownValues.length).toBe(count);

    const dropdownText = await page.$$("//input[@id='justAnInputBox'] /parent :: div /following-sibling :: div /ul /li /span[@class='comboTreeItemTitle']");

    for(let option of dropdownText){
        let value = await option.textContent();
        console.log("Dropdown option: " + value);
        if(await value.includes("choice 2") || await value.includes("choice 6") || await value.includes("choice 7")){
            console.log("Dropdown option: " + value);
            await option.click();
            // break;
        }
    }
});