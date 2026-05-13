import { test, expect } from "@playwright/test";

test.beforeAll("beforeAll", async () => {
  console.log("Test runs one time before all tests");
});

test.beforeEach("beforeEach", async ({ page }) => {
  await page.goto("https://www.youtube.com/");
});

test.afterAll("afterAll", async () => {
  console.log("This runs once after all tests are executed");
});

test.afterEach("afterEach", async () => {
  console.log("This runs  after every tests is executed");
});

test(" test case 1", async ({ page }) => {
  //   await page.goto("https://www.youtube.com/");
  await page.getByRole("combobox", { name: "Search" }).click();
  await page
    .getByRole("combobox", { name: "Search" })
    .fill("playwright by tester talk");
  await page.getByRole("combobox", { name: "Search" }).press("ArrowDown");
  await page
    .getByRole("button", { name: "playwright by testers talk" })
    .click();
  await page
    .getByRole("link", { name: "Playwright by Testers Talk☑️" })
    .click();
  await expect(
    page.getByRole("link", { name: "Playwright by Testers Talk☑️" })
  ).toBeVisible();
});

test("test case 2", async ({ page }) => {
  //   await page.goto("https://www.youtube.com/");
  await page.getByRole("combobox", { name: "Search" }).click();
  await page
    .getByRole("combobox", { name: "Search" })
    .fill("playwright by tester tal");
  await page.getByRole("combobox", { name: "Search" }).press("ArrowDown");
  await page
    .getByRole("button", { name: "playwright by testers talk" })
    .click();
  await page
    .getByRole("link", { name: "Playwright by Testers Talk☑️" })
    .click();
  await expect(
    page.getByRole("link", { name: "Playwright by Testers Talk☑️" })
  ).toBeVisible();
});
