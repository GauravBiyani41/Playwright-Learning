import { test, expect } from "@playwright/test";

test.describe.configure({ mode: "default" });

test.beforeAll(async ({}, testInfo) => {
    console.log("BeforeAll - Worker:", testInfo.workerIndex);
});

test.beforeEach(async ({}, testInfo) => {
    console.log("BeforeEach - Worker:", testInfo.workerIndex);
});

test.afterEach(async ({}, testInfo) => {
    console.log("AfterEach - Worker:", testInfo.workerIndex);
    console.log("Test status:", testInfo.status);
    console.log("Retry number:", testInfo.retry);
});

test.afterAll(async ({}, testInfo) => {
    console.log("AfterAll - Worker:", testInfo.workerIndex);
});

test("Test Case 1 - Passing test", async () => {
    expect(10).toBe(10);
});

test("Test Case 2 - Failing test", async () => {
    expect(10).toBe(20);
});

test("Test Case 3 - Passing test", async () => {
    expect(30).toBe(30);
});