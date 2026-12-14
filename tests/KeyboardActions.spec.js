import {test, expect} from "@playwright/test";

test("Keyboard Actions", async ({page})=>{

    await page.goto("https://gotranscript.com/text-compare");

    const text1 = await page.locator("//textarea[@name='text1']");

    const text2 = await page.locator("//textarea[@name='text2']");

    await text1.fill("My name is Priyanshu");

    await page.keyboard.press("Control+A");

    await page.keyboard.press("Control+C");

    await page.keyboard.down("Tab");
    await page.keyboard.up("Tab");

    // Another approach
    // await text2.click();

    await page.keyboard.press("Control+V");
    
    await page.waitForTimeout(3000);

});