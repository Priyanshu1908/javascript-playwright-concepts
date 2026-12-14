import {test, expect} from "@playwright/test";

test("File Upload", async ({page}) =>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    const singleFileInput = await page.locator("//input[@id='singleFileInput']");

    await page.locator("//input[@id='singleFileInput']").scrollIntoViewIfNeeded();

    await singleFileInput.setInputFiles("test1.txt");

    await page.locator("//button[text()='Upload Single File']").click();

    await expect(await page.locator("//p[@id='singleFileStatus']")).toContainText("Single file selected");

    await page.waitForTimeout(2000);

    await singleFileInput.setInputFiles([]);

    await page.waitForTimeout(2000);

    const multipleFileInput = await page.locator("//input[@id='multipleFilesInput']");

    await multipleFileInput.setInputFiles(['test1.txt', 'test2.txt']);

    await page.locator("//button[text()='Upload Multiple Files']").click();

    await expect(await page.locator("//p[@id='multipleFilesStatus']")).toContainText("Multiple files selected");

    await page.waitForTimeout(2000);

    await multipleFileInput.setInputFiles([]);

    await page.waitForTimeout(2000);

});