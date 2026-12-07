import {test, expect} from '@playwright/test';

test('Auto Suggestions', async ({page}) => {

    await page.goto('https://www.redbus.in/');

    await page.locator("//input[@id='srcinput']").fill("Delhi");

    await page.waitForSelector("//div[@role='option'] /div /div /div[text()='Delhi'] /preceding-sibling :: div");
    const autoSuggestions = await page.$$("//div[@role='option'] /div /div /div[text()='Delhi'] /preceding-sibling :: div");
    
    const count = await autoSuggestions.length;
    console.log("Auto Suggestions count: " + count);
    await expect(autoSuggestions.length).toBe(count);

    for(let suggestion of autoSuggestions){
        let value = await suggestion.textContent();
        console.log("Auto Suggestion: " + value);
        if(await value.includes("Airport")){
            console.log("Auto Suggestion: " + value);
            await suggestion.click();
            break;
        }
    }
    
});