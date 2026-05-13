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
  testData,
}) => {
  await homePage.goToURL();
  await homePage.searchKeyword(String(testData.Module1TestData?.Skill1));

  await listingPage.clickOnPlaylist(String(testData.Module1TestData?.Skill1));

  await resultPage.validatePageTitle(`${process.env.Tab_Title}`);
  console.log(`Skill : ${String(testData.Module1TestData?.Skill1)}`);
  console.log(`Skill : ${String(testData.Module1TestData?.Skill2)}`);
  console.log(`Skill : ${String(testData.Module1TestData?.Skill3)}`);
});
