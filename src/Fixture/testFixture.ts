import { test as base } from "@playwright/test";
import { HomePage } from "../POMPages/HomePage";
import { ListingPage } from "../POMPages/ListingPage";
import { ResultPage } from "../POMPages/ResultPage";
import { loadTestData } from "../utilities/JSONHelper";
import { TestData } from "../interface/module1TestData.interface";
export const test = base.extend<{
  saveLogs: void;
  homePage: HomePage;
  listingPage: ListingPage;
  resultPage: ResultPage;
  testData: TestData;
}>({
  saveLogs: [
    async ({}, use) => {
      await use();
    },
    {
      auto: true,
    },
  ],
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },
  resultPage: async ({ page }, use) => {
    const resultPage = new ResultPage(page);
    await use(resultPage);
  },
  listingPage: async ({ page }, use) => {
    const listingPage = new ListingPage(page);
    await use(listingPage);
  },
  testData: async ({}, use) => {
    const data = await loadTestData();
    await use(data);
  },
});
