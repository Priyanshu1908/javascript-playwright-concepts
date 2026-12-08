import{test, expect} from "@playwright/test";

test("Dialog Handler - Alert", async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on("dialog", async dialog => {
        
        await page.waitForTimeout(2000);
        console.log("Dialog message: " + await dialog.message());
        await expect(await dialog.message()).toContain("alert box");
        await expect(await dialog.type()).toBe("alert");
        await dialog.accept();

    });

    await page.locator("//button[@id='alertBtn']").click();
});

test("Dialog Handler - Confirm", async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on("dialog", async dialog => {
        await page.waitForTimeout(2000);
        console.log("Dialog message: " + await dialog.message());
        await expect(await dialog.message()).toContain("Press a button!");
        await expect(await dialog.type()).toBe("confirm");
        await dialog.dismiss();
    });

    await page.locator("//button[@id='confirmBtn']").click();
    await expect(await page.locator("//p[@id='demo']")).toHaveText("You pressed Cancel!");

});

test("Dialog Handler - Prompt", async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on("dialog", async dialog => {
        await page.waitForTimeout(2000);
        console.log("Dialog message: " + await dialog.message());
        await expect(await dialog.message()).toContain("Please enter your name");
        await expect(await dialog.type()).toBe("prompt");
        await dialog.accept("Test");
    });

    await page.locator("//button[@id='promptBtn']").click();
    await page.waitForTimeout(2000);
    await expect(await page.locator("//p[@id='demo']")).toHaveText("Hello Test! How are you today?");
});