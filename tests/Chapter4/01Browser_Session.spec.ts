import { test, expect } from "@playwright/test";

test("My first playwright Typescript test", async ({ page, browser }) => {
  await page.goto("https://www.youtube.com/");
  await page
    .getByRole("combobox", { name: "Search" })
    .fill("playwright by testers talk");
  await page.getByRole("combobox", { name: "Search" }).press("Enter");
  await page
    .getByRole("link", { name: "Playwright by Testers Talk ✅" })
    .first()
    .click();
  await expect(
    page.locator('[title="Playwright by Testers Talk ✅"]'),
  ).toHaveText("Playwright by Testers Talk ✅");

  //new browser window
  const context2 = await browser.newContext();
  const page2 = await context2.newPage();

  await page2.goto("https://www.youtube.com/");
  await page2
    .getByRole("combobox", { name: "Search" })
    .fill("playwright by testers talk");
  await page2.getByRole("combobox", { name: "Search" }).press("Enter");
  await page2
    .getByRole("link", { name: "Playwright by Testers Talk ✅" })
    .first()
    .click();
  await expect(
    page2.locator('[title="Playwright by Testers Talk ✅"]'),
  ).toHaveText("Playwright by Testers Talk ✅");

  // creating a new tab
  const newTab = await context2.newPage();

  await newTab.goto("https://www.youtube.com/");
  await newTab
    .getByRole("combobox", { name: "Search" })
    .fill("playwright by testers talk");
  await newTab.getByRole("combobox", { name: "Search" }).press("Enter");
});
