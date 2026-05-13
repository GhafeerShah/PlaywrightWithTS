import { test, expect } from "@playwright/test";

test("Reading data from ENV file in playwright", async ({ page }) => {
  await page.goto(`${process.env.YOUTUBE_URL}`);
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
