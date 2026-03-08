import { expect } from "@playwright/test";
import { Locator, Page } from "playwright";
import { loginPage } from "../globalPagesSetup";

/**
 * BrowserUtility class provides utility methods for common browser interactions
 */
export class BrowserUtility {

    // ADD YOUR OWN BROWSER UTILITY METHODS HERE...

  /**
   * Checks a checkbox or radio button and verifies it's checked
   * @param locator - The Playwright Locator for the element
   * @throws Will throw an error if the element can't be checked or verified
   */
  static async check(locator: Locator): Promise<void> {
    await locator.check();
    await expect(locator).toBeChecked();
  }

  /**
   * Unchecks a checkbox or radio button and verifies it's unchecked
   * @param locator - The Playwright Locator for the element
   * @throws Will throw an error if the element can't be unchecked or verified
   */
  static async uncheck(locator: Locator): Promise<void> {
    await locator.uncheck();
    await expect(locator).not.toBeChecked();
  }

  /**
   * Verifies the title of the current page
   * @param page - The Playwright Page object
   * @param expected - The expected title of the page
   * @throws Will throw an error if the actual title doesn't match the expected title
   */
  static async verify_title(page: Page, expected: string): Promise<void> {
    const actual = await page.title();
    expect(actual).toBe(expected);
  }

  /**
   * Enters input into a form field if it's visible
   * @param locator - The Playwright Locator for the element
   * @param input - The text to enter into the field
   * @throws Will throw an error if the element is not visible
   */
  static async enter_input(locator: Locator, input: string): Promise<void> {
    if (await locator.isVisible()) {
      await locator.fill(input);
    } else {
      throw new Error(`Element is not visible: ${locator}`);
    }
  }

  /**
   * Scrolls down the page until the element is visible
   * @param locator - The Playwright Locator for the element to scroll to
   * @param page - The Playwright Page object
   * @param maxScrolls - Maximum number of scroll attempts (default: 10)
   * @throws Will throw an error if the element is not visible after scrolling
   */
  static async scrollToElement(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible({ timeout: 5000 });
    await locator.scrollIntoViewIfNeeded();
    if (!(await locator.isVisible())) {
      throw new Error('Element not visible after scrolling');
    }
  }

  /**
   * Scrolls to the bottom of the page
   * @param page - The Playwright Page object
   */
  static async scrollToBottom(page: Page): Promise<void> {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }

  static async hoverAndSubmit(button: Locator): Promise<void> {
  await button.scrollIntoViewIfNeeded();
  await button.waitFor({ state: 'visible' });
  await button.hover();
  await button.focus();
  await button.page().waitForTimeout(500);
  // get the nearest parent form and submit
  await button.evaluate((btn: HTMLButtonElement) => {
    const form = btn.closest('form');
    form?.requestSubmit();
  });
}

/**
   * Hover over an element and click the actual Vue component wrapper
   * Works for buttons inside Vue forms where native clicks may not trigger actions.
   */
  static async hoverAndClickVue(locator: Locator): Promise<void> {
    // Wait until the element is visible and enabled
    await locator.scrollIntoViewIfNeeded();
    await locator.waitFor({ state: 'visible' });
    await locator.hover();
    await locator.focus();
    await locator.page().waitForTimeout(200); // small pause to ensure animations/render

    // Click the closest interactive element that Vue listens to
    await locator.evaluate((btn: HTMLElement) => {
      // Traverse up to find the Vue component root if needed
      let el: HTMLElement | null = btn;
      while (el && !(el.hasAttribute('data-v-') || el.tagName === 'BUTTON')) {
        el = el.parentElement;
      }
      if (el) {
        el.click();
      } else {
        // fallback: click the original button
        btn.click();
      }
    });
    // Extra safety: wait a short time for Vue to react
    await locator.page().waitForTimeout(500);
  }

  static async fillInput(page: Page, input: Locator, text: string) {
    await input.focus();
    await input.fill(''); // clear existing value
    await input.type(text, { delay: 50 }); // simulate human typing
    await input.evaluate((el: HTMLInputElement) => {
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.blur(); // trigger blur if needed
    });
  }

  static async hoverAndSubmitForm(page: Page, submitButton: Locator) {
    await submitButton.waitFor({ state: 'visible' });
    await submitButton.hover();
    await submitButton.click();
  }

}