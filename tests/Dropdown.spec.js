import {test, expect} from "@playwright/test";

test("Dropdown", async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const dropdown = await page.locator("//select[@id='country']");

    await dropdown.selectOption({label: "India"});
    await expect(dropdown).toHaveValue("india");

    await page.waitForTimeout(2000);

    await dropdown.selectOption({value: "uk"});

    await page.waitForTimeout(2000);

    await dropdown.selectOption({index: 3});

    await page.waitForTimeout(2000);

    await page.selectOption("#country", 'Japan');

    await page.waitForTimeout(2000);

    const dropdownOptions = await page.locator("#country option");
    const count = await dropdownOptions.count();
    console.log("Dropdown count: " + count);
    await expect(dropdownOptions).toHaveCount(count);

    const dropdownValues = await page.$$("#country option");
    console.log("Dropdown values: " + dropdownValues.length);
    await expect(dropdownValues.length).toBe(count);

    const countries = await page.locator("#country").textContent();
    console.log("Dropdown countries: " + countries);
    await expect(countries.includes("India")).toBeTruthy();

    const options = await page.$$("#country option");
    let status = false;

    for(let option of options){
        let value = await option.textContent();
        if(await value.includes("France")){
            console.log("Dropdown option: " + value);
            status = true;
            await page.selectOption("#country", value);
            break;
        }
    }
    await expect(status).toBeTruthy();

    await page.waitForTimeout(2000);
});