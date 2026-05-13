import { test, expect } from "@playwright/test";

test("Dropdown selection", async ({ page }) => {
  await page.goto("https://www.facebook.com/");
  await page
    .getByRole("button", { name: "Create new account" })
    .click({ button: "left" });
  //select dropdown by value
  await page.getByLabel("Month").selectOption("3");

  //select dropdown by visible text
  await page.getByLabel("Month").selectOption("Oct");

  //Validate all the options
  await expect(page.locator("#month > option")).toHaveText([
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ]);
});
