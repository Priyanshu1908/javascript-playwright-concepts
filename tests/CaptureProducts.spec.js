import {test, expect} from "@playwright/test";

test("Capture Products", async ({page}) => {
  
    await page.goto("https://demoblaze.com/");

    await page.waitForSelector("//div /descendant :: h4[@class='card-title'] /a");
    const products = await page.$$("//div /descendant :: h4[@class='card-title'] /a");

    for(const product of products) {
        const productName = await product.textContent();
        console.log(productName);
    }

});