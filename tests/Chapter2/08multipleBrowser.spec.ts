import { test, expect } from "@playwright/test";

test("Browser context", async ({ page, browser }) => {
  await page.goto("https://www.youtube.com/");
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

  const newBrowser = await browser.newContext();
  const page2 = await newBrowser.newPage();

  await page2.goto("https://www.github.com/");

  const newTab = await newBrowser.newPage();
  await newTab.goto("https://www.github.com");
});
