import { test, expect } from "@playwright/test";
test.describe("alerts and pop-ups", () => {
  test(
    "Alerts and prompts in playwright",
    { tag: ["@PlaywrightWithJenkins"] },
    async ({ page }) => {
      await page.goto(
        "https://www.selenium.dev/documentation/webdriver/interactions/alerts/",
      );

      page.once("dialog", (dialogue) => {
        dialogue.accept();
        console.log(`dialog type is : ${dialogue.type()}`);
        console.log(`This is the message: ${dialogue.message()}`);
      });
      await page.getByText("See an example alert", { exact: true }).click();
    },
  );

  test(
    "Alerts and prompts cancel in playwright",
    { tag: ["@PlaywrightWithJenkins"] },
    async ({ page }) => {
      await page.goto(
        "https://www.selenium.dev/documentation/webdriver/interactions/alerts/",
      );

      page.once("dialog", (dialogue) => {
        // dialogue.accept();
        dialogue.dismiss();
        console.log(`dialog type is : ${dialogue.type()}`);
        console.log(`This is the message: ${dialogue.message()}`);
      });
      await page.getByText("See a sample confirm", { exact: true }).click();
    },
  );

  test("Alerts and prompts accept in playwright", async ({ page }) => {
    await page.goto(
      "https://www.selenium.dev/documentation/webdriver/interactions/alerts/",
    );

    page.once("dialog", async (dialogue) => {
      console.log(`dialog type is : ${dialogue.type()}`);
      console.log(`This is the message: ${dialogue.message()}`);
      await dialogue.accept("playwright");
    });
    await page.getByText("See a sample prompt", { exact: true }).click();
  });
});
