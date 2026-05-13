import { test, expect } from "@playwright/test";
import { parse } from "csv-parse/sync";
import fs from "fs";
import path from "path";

type TestRecords = {
  Skill1: string;
  Skill2: string;
};
const records = parse(
  fs.readFileSync(path.join(__dirname, "../../test-data/QA/testdata.csv")),
  {
    columns: true,
    skip_empty_lines: true,
  },
) as TestRecords[];

for (const record of records) {
  test(`Data Driven Testing using CSV file in playwright : ${record.Skill1}`, async ({
    page,
  }) => {
    await page.goto(`${process.env.YOUTUBE_URL}`);
    await page.getByRole("combobox", { name: "Search" }).fill(record.Skill1);
    await page.getByRole("combobox", { name: "Search" }).press("Enter");
    await page
      .getByRole("link", { name: `${record.Skill1} ✅` })
      .first()
      .click();
    await expect(page.locator(`[title='${record.Skill1} ✅' ]`)).toHaveText(
      `${record.Skill1} ✅`,
    );
  });
}
