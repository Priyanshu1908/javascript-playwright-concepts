import {test, expect} from "@playwright/test";

test('Hidden Dropdown', async ({page}) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.locator("//input[@name='username']").fill("Admin");

    await page.locator("//input[@name='password']").fill("admin123");

    await page.locator("//button[@type='submit']").click();

    await page.locator("//span[normalize-space()='PIM']").click();

    await page.waitForSelector("//label[text()='Job Title'] /parent::div /following-sibling :: div /div /div /div[1]");

    const jobTitleDropdown = await page.locator("//label[text()='Job Title'] /parent::div /following-sibling :: div /div /div /div[1]");
    await jobTitleDropdown.click();

    await page.waitForSelector("//label[text()='Job Title'] /parent::div /following-sibling :: div /div /div /following-sibling::div /div /span");

    const jobTitleOptions = await page.$$("//label[text()='Job Title'] /parent::div /following-sibling :: div /div /div /following-sibling::div /div /span");

    const count = await jobTitleOptions.length;
    console.log("Job Title count: " + count);
    await expect(jobTitleOptions.length).toBe(count);

    for(let option of jobTitleOptions){
        let value = await option.textContent();
        console.log("Job Title option: " + value);
        if(await value.includes("QA Lead")){
            console.log("Job Title option: " + value);
            await option.click();
            await expect(jobTitleDropdown).toHaveText(value);
            break;
        }
    }

    await page.waitForTimeout(2000);

});