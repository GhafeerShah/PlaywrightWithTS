import { Locator, Page } from "@playwright/test";

export class HomePage {
  readonly page: Page;
  readonly searchTextField: Locator;

  constructor(page: Page) {
    this.page = page;

    //Elements
    this.searchTextField = page.locator('[placeholder="Search"]');
  }
  //Methods
  async goToURL() {
    if (process.env.TEST_EXECUTION_ENV == "QA") {
      await this.page.goto(`${process.env.YOUTUBE_URL}`);
      console.log(
        `Tests are running in ${process.env.TEST_EXECUTION_ENV} env.`,
      );
    } else if (process.env.TEST_EXECUTION_ENV == "dev") {
      await this.page.goto(`${process.env.YOUTUBE_URL}`);
      console.log(
        `Tests are running in ${process.env.TEST_EXECUTION_ENV} env.`,
      );
    }
  }

  async searchKeyword(keyword: string) {
    await this.searchTextField.click();
    await this.searchTextField.fill(keyword);
    await this.searchTextField.press("Enter");
  }
}
