import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  await test.step("Navigate to the page", async () => {
    await page.goto("https://github.com/");
    await page.getByRole("link", { name: "Sign in" }).click();
  });
  await test.step("Populate username and password", async () => {
    await page
      .getByRole("textbox", { name: "Username or email address" })
      .click();
    await page
      .getByRole("textbox", { name: "Username or email address" })
      .fill("testuser");
    await page.getByRole("textbox", { name: "Password" }).click();
    await page.getByRole("textbox", { name: "Password" }).fill("test123");
  });
  await test.step("Click Login CTA", async () => {
    await page.getByRole("button", { name: "Sign in", exact: true }).click();
  });
  await test.step("Validate the error message", async () => {
    await expect(page.getByRole("alert")).toContainText(
      "Incorrect username or password.",
    );
  });
});
