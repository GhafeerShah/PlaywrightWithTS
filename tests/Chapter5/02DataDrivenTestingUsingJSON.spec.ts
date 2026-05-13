import { test, expect } from "@playwright/test";
import testData from "../../test-data/QA/testdata.json";

type TestData = {
  testData1: {
    skillSet1: string;
    skillSet2: string;
  };
  testData2: {
    skillSet1: string;
    skillSet2: string;
  };
};

const typedTestData = testData as TestData;

for (const dataSetName in typedTestData) {
  const skill = typedTestData[dataSetName as keyof TestData];

  test(`Data Driven Testing using JSON file in playwright : ${skill.skillSet1}`, async ({
    page,
  }) => {
    await page.goto(`${process.env.YOUTUBE_URL}`);
    await page.getByRole("combobox", { name: "Search" }).fill(skill.skillSet1);
    await page.getByRole("combobox", { name: "Search" }).press("Enter");
    await page
      .getByRole("link", { name: `${skill.skillSet1} ✅` })
      .first()
      .click();
    await expect(page.locator(`[title='${skill.skillSet1} ✅' ]`)).toHaveText(
      `${skill.skillSet1} ✅`,
    );
  });
}
