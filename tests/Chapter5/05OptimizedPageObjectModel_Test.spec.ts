// import { test, expect } from "@playwright/test";
// import { HomePage } from "../../src/POMPages/HomePage";
// import { ListingPage } from "../../src/POMPages/ListingPage";
// import { ResultPage } from "../../src/POMPages/ResultPage";
import { test } from "../../src/Fixture/testFixture";
test("Page object model test case", async ({
  page,
  homePage,
  listingPage,
  resultPage,
}) => {
  await homePage.goToURL();
  await homePage.searchKeyword(`${process.env.SEARCH_KEYWORD}`);

  await listingPage.clickOnPlaylist(`${process.env.SEARCH_KEYWORD}`);

  await resultPage.validatePageTitle(`${process.env.Tab_Title}`);
});
