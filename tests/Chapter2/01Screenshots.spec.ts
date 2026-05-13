import { test, expect } from "@playwright/test";
import { asyncWrapProviders } from "async_hooks";

test("Screenshot of Element, page and full page ", async ({ page }) => {
  await page.goto("https://www.youtube.com/@testerstalk");

  //screenshot element
  await page.locator("#page-header-container").screenshot({
    path: "/Users/ghafeer/Projects/TS-Playwright/screenshot/Elementscreenshot.png",
  });
  //screenshot page
  await page.screenshot({
    path: "/Users/ghafeer/Projects/TS-Playwright/screenshot/Pagescreenshot.png",
  });
  //screenshot full page
  await page.screenshot({
    path: "/Users/ghafeer/Projects/TS-Playwright/screenshot/fullPagescreenshot.png",
    fullPage: true,
  });
});
