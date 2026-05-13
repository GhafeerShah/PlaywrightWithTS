import { test, expect } from "@playwright/test";

test("Date picker", async ({ page }) => {
  //navigate to the URL
  await page.goto("https://jqueryui.com/datepicker/");

  //select the iframe
  const iframe = page.frameLocator('[class="demo-frame"]');

  //hardcode the date
  //   await iframe.locator('[id="datepicker"]').fill("09/15/2025");

  //select dynamic value
  //   await iframe.locator('[id="datepicker"]').click();
  //   await iframe.locator(".ui-datepicker-today").click();

  //Previous date
  //   await iframe.locator('[id="datepicker"]').click();
  //   await iframe.locator('[title="Prev"]').click();
  //   await iframe.locator("text='15'").click();

  //Future date
  await iframe.locator('[id="datepicker"]').click();
  await iframe.locator('[title="Next"]').click();
  await iframe.locator("text='15'").click();
});
