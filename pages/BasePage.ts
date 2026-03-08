import { expect } from '@playwright/test';
import { Page } from 'playwright';
import { BrowserUtility } from '../utilities/Browserutility';

/**
 * BasePage class represents common functionality for all page objects
 */
export class BasePage {
  protected page: Page;

  /**
   * Constructs a BasePage instance
   * @param page - The Playwright Page object
   */
  constructor(page: Page) {
    this.page = page;
  }
  
  /**
   * Performs login operation using Basic Authentication
   * and navigates to the specified URL
   * @throws Will throw an error if login fails or page title doesn't match
   */
  async verifyLoginPage(): Promise<void> {
    const code = Buffer.from(`${process.env.EZRA_VALID_USERNAME}:${process.env.EZRA_VALID_PASSWORD}`).toString("base64");
    await this.page.setExtraHTTPHeaders({Authorization: `Basic ${code}`});
    await this.page.goto(process.env.EZRA_LOGIN_URL as string);
    BrowserUtility.verify_title(this.page, 'Ezra');
  }

  async handleNewTab(action: () => Promise<void>): Promise<Page> {
    // Wait for the new page to open
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      action(), // Perform the action that opens the new tab
    ]);
    await newPage.waitForLoadState();
    return newPage;
  }
}