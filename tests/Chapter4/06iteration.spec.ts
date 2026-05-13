import { test, expect } from "@playwright/test";

test("iteration in playwright", async ({ page }) => {
  await page.goto("https://github.com/BakkappaN/");
  const selectorKeys = await page.$$(".repo");

  for (const selectorKey of selectorKeys) {
    const text = await selectorKey.textContent();
    console.log(`the 1st loop result ${text}`);
  }

  console.log(`===========================`);

  for (let index = 0; index < selectorKeys.length; index++) {
    const element = await selectorKeys[index].textContent();
    console.log(`the 2nd loop result ${element}`);
  }

  console.log(`===========================`);

  const selectorKeys2 = await page.locator(".repo");
  const count = await selectorKeys2.count();

  for (let index = 0; index < count; index++) {
    const element = await selectorKeys2.nth(index).textContent();
    console.log(`the 3rd loop result ${element}`);
  }
});
