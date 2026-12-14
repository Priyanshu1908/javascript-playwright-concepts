import {test, expect} from '@playwright/test';

test('Handle Frame - Switch to frame and interact with elements', async ({page}) => {
    
    await page.goto('https://ui.vision/demo/webtest/frames/');

    const frames = await page.frames();
    console.log("Total frames: " + frames.length);

    const frame1 = await page.frame({url: 'https://ui.vision/demo/webtest/frames/frame_1'});

    await frame1.fill('//input[@name="mytext1"]', "Test1");  

    await expect(await frame1.locator('//input[@name="mytext1"]')).toHaveValue("Test1");

    await page.waitForTimeout(2000);

    const frame2Input = await page.frameLocator('//frame[@src="frame_2.html"]').locator('//input[@name="mytext2"]');

    await frame2Input.fill("Test2");

    await expect(frame2Input).toHaveValue("Test2");

    await page.waitForTimeout(2000);

    const frame3 = await page.frame({url: 'https://ui.vision/demo/webtest/frames/frame_3'});

    const childFrames = await frame3.childFrames();

    await childFrames[0].locator("//div[@id='i9']").check();
    await expect(await childFrames[0].locator("//div[@id='i9']")).toBeChecked();

});