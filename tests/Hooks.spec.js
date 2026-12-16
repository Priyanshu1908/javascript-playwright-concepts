import {test, expect} from "@playwright/test";

let page;

test.beforeAll("Before All", async ({browser}) =>{

    page = await browser.newPage();

    await page.goto("https://demoblaze.com/");

    await page.click("#login2");

    await page.fill("#loginusername", "pavanol");

    await page.fill("#loginpassword", "test@123");

    await page.click("//button[normalize-space()='Log in']");

    await page.waitForTimeout(3000);
    
})

test.beforeEach("Before Each", async ()=>{

    await expect(page.locator("//a[@id='nameofuser']")).toContainText("pavanol");

});

test("Validate Products Count", async ()=>{

    const products = await page.$$("//div[@class='card-block'] /h4 /a");

    const count = await products.length;
    console.log("No of products on the page are:", count);

    await expect(products).toHaveLength(count);

});

test("Add product to Cart", async () =>{

    await page.click("//a[normalize-space()='Samsung galaxy s6']");

    page.on("dialog", async dialog=>{

        await page.waitForTimeout(2000);

        await dialog.accept();
    });

    await page.click("//a[normalize-space()='Add to cart']");

    await page.waitForTimeout(2000);

    await page.click("//a[normalize-space()='Cart']");

    await page.waitForSelector("(//td[normalize-space()='Samsung galaxy s6'])[1]");

    await expect(page.locator("(//td[normalize-space()='Samsung galaxy s6'])[1]")).toContainText("Samsung galaxy s6");
    
});

test.afterEach("After Each", async () =>{

    await expect(page.locator("//a[@id='logout2']")).toContainText("Log out");

});

test.afterAll("After All", async () =>{

    await page.click("//a[@id='logout2']");

    await page.waitForTimeout(3000);

});