import { test, expect } from "@playwright/test";

test("Mouse actions", async ({ page }) => {
  await page.goto("https://www.google.com/search?q=playwright+by+testers+talk");
  await page
    .getByRole("link", { name: "Playwright by Testers Talk ✅" })
    .click({ button: "left" });
});
