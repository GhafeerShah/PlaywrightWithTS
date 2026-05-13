import { test, expect } from "@playwright/test";

const searchKeyWords = [
  "playwright by tester talk",
  "Cypress by tester talk",
  "API testing by tester talk",
];
for (const searchKeyWord of searchKeyWords) {
  test(`test case 1 ${searchKeyWord}`, async ({ page }) => {
    await page.goto("https://www.youtube.com/");
    await page.getByRole("combobox", { name: "Search" }).click();
    await page.getByRole("combobox", { name: "Search" }).fill(searchKeyWord);
    await page.getByRole("combobox", { name: "Search" }).press("Enter");
    await page.getByRole("link", { name: searchKeyWord }).click();
    await expect(page.getByRole("link", { name: searchKeyWord })).toBeVisible();
  });
}
