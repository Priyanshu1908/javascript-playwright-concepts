import {test, expect} from "@playwright/test";

test.skip("Date Picker - Direct passing date value", async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.locator("//input[@id='datepicker']").fill("03/15/2026");

    await page.waitForTimeout(2000);

});

test.skip("Previous Date Picker - Using for loop", async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.locator("//input[@id='datepicker']").click();

    const year = "2023";
    const month = "October";
    const date = "3";

    while(true){

        const currentYear = await page.locator(".ui-datepicker-year").textContent();
        const currentMonth = await page.locator(".ui-datepicker-month").textContent();

        if(currentYear == year && currentMonth == month){

            break;
        }

        await page.click("//span[text()='Prev'] /parent::a");
    }

    const dates = await page.$$("//a[@class='ui-state-default']");

    for(let dt of dates){
        if(await dt.textContent() == date){
            await dt.click();
        }
    }

    await page.waitForTimeout(2000);

});

test("Future Date Picker - Using for loop", async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.locator("//input[@id='datepicker']").click();

    const year = "2027";
    const month = "August";
    const date = "19";

    while(true){

        const currentYear = await page.locator(".ui-datepicker-year").textContent();
        const currentMonth = await page.locator(".ui-datepicker-month").textContent();

        if(currentYear == year && currentMonth == month){

            break;
        }

        await page.click("//span[text()='Next'] /parent::a");
    }

    const dates = await page.$$("//a[@class='ui-state-default']");

    for(let dt of dates){
        if(await dt.textContent() == date){
            await dt.click();
        }
    }

    // Click directly on the date without using loop
    // await page.click(`//a[@class="ui-state-default" and text()="${date}"]`);

    await page.waitForTimeout(2000);

});