import {test, expect} from "@playwright/test";

test("Screenshots", async ({page}) =>{

    await page.goto("https://demoblaze.com/");

    await page.click("#login2");

    await page.fill("#loginusername", 'pavanol');

    await page.fill("#loginpassword", 'test@123');

    await page.click("//button[normalize-space()='Log in']");

    await page.waitForSelector("//a[@id='logout2']");

    await page.screenshot({path: 'screenshot.png'});

    await page.screenshot({fullPage: true, path: 'fullpage.png'});

    const product1 = await page.locator("//div[@id='tbodyid'] /div[1]");

    await product1.screenshot({path: 'prduct1.png'});

    await page.waitForTimeout(2000);

});