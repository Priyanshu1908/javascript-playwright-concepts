import {test, expect} from "@playwright/test";

test("Test1@smoke", async ({}) =>{console.log("This is test 1")});

test("Test2@sanity", async ({}) =>{console.log("This is test 2")});

test("Test3@sanity", async ({}) =>{console.log("This is test 3")});

test("Test4@regression", async ({}) =>{console.log("This is test 4")});

test("Test5@regression", async ({}) =>{console.log("This is test 5")});

test("Test6@regression@sanity", async ({}) =>{console.log("This is test 6")});