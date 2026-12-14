import {test, expect} from "@playwright/test";

test("Mouse Hover", async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.hover("//button[normalize-space()='Point Me']");

    await page.waitForTimeout(2000);

    await page.hover("//a[normalize-space()='Laptops']");

    await page.waitForTimeout(2000);

});