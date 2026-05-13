import { Locator, Page } from "@playwright/test";

export class ListingPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;

    //Elements
  }
  //Methods

  async clickOnPlaylist(text: string) {
    await this.page.getByText(text).first().click();
  }
}
