import { test, expect } from "@playwright/test";
import { HomePage } from "../../src/POMPages/HomePage";
import { ListingPage } from "../../src/POMPages/ListingPage";
import { ResultPage } from "../../src/POMPages/ResultPage";

test("Page object model test case", async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goToURL();
  await homePage.searchKeyword(`${process.env.SEARCH_KEYWORD}`);

  const listingPage = new ListingPage(page);
  await listingPage.clickOnPlaylist(`${process.env.SEARCH_KEYWORD}`);

  const resultPage = new ResultPage(page);
  await resultPage.validatePageTitle(`${process.env.Tab_Title}`);
});
