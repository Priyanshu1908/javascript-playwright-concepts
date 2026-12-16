import {test, expect} from "@playwright/test";

test.beforeAll("Before All", async()=>{ console.log("Before All")});

test.beforeEach("Before Each", async()=>{ console.log("Before Each")});

test.afterEach("Before All", async()=>{ console.log("After Each")});

test.afterAll("Before Each", async()=>{ console.log("After All")});

test.describe.only("Group 1", ()=>{

    test("Test 1", async ({page})=>{

    console.log("This is Test 1");

    });

    test("Test 2", async ({page})=>{    

    console.log("This is Test 2");

    });

});

test.describe.skip("Group 2", ()=>{

    test("Test 3", async ({page})=>{

    console.log("This is Test 3");

    });

    test("Test 4", async ({page})=>{

        console.log("This is Test 4");

    });

});