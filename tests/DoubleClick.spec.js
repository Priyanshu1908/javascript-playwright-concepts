import {test, expect} from "@playwright/test";

test("Double Click", async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const button = await page.locator("//button[normalize-space()='Copy Text']");

    const text1 = await page.locator("#field1").getAttribute("value");
    console.log("Text in Field 1 is:", text1);
    const text2 = await page.locator("#field2");

    await button.dblclick();
    //Another way to perform double click
    // await button.click({button: 'left' , clickCount: 2});

    expect(text2).toHaveValue(text1);

    await page.waitForTimeout(2000);
})