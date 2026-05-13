import { test, expect } from "@playwright/test";

test(
  "Codegen test case",
  { tag: ["@PlaywrightWithJenkins"] },
  async ({ page }) => {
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
      page.getByRole("link", { name: "Playwright by Testers Talk☑️" }),
    ).toBeVisible();
  },
);
