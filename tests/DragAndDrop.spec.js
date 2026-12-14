import {test, expect} from "@playwright/test";

test("Drag and Drop", async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    const draggable = await page.locator("//div[@id='draggable']");

    const droppable = await page.locator("//div[@id='droppable']");

    await draggable.dragTo(droppable);

    //Another approach
    /*await draggable.hover();
    await page.mouse.down();

    await droppable.hover();
    await page.mouse.up();*/


    await page.waitForTimeout(3000);

});