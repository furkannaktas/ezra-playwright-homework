import { BasePage } from "./BasePage";
import { Locator } from 'playwright';
import { BrowserUtility } from "../utilities/Browserutility";

export class LoginPage extends BasePage {

  public readonly emailInputField: Locator 
    = this.page.locator("#email");

  public readonly passwordInputField: Locator 
    = this.page.locator("#password");

  public readonly submitButton: Locator 
    = this.page.locator("//button[contains(@class, 'submit-btn') and normalize-space()='Submit']");

  public readonly form: Locator 
    = this.page.locator('form');

  public getPage(): import('playwright').Page {
    return this.page;
  }

}
