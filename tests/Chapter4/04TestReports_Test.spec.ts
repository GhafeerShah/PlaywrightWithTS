import { test, expect } from "@playwright/test";
test.describe("Smoke Test", () => {
  test("Test 1", async ({ page }) => {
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
  });
});

test.describe("Regression Test", () => {
  test("Test 2", async ({ page }) => {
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
  });
  test("Test 3", async ({ page }) => {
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
  });
  test("Test 4", async ({ page, browser }) => {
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
    ).toHaveText("Playwright Typescript by Testers Talk ✅");
  });
});
