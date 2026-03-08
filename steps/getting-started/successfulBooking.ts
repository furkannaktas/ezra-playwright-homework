import { Given, Then, When } from "@cucumber/cucumber";
import { expect} from "@playwright/test";
import { loginPage, page } from "../../globalPagesSetup";
import { BrowserUtility } from "../../utilities/Browserutility";


Given('user is on the login page', async function () {
    await loginPage.verifyLoginPage();
});

When('user enters valid email and password', async function () {
    const code = Buffer.from(`${process.env.EZRA_VALID_USERNAME}:${process.env.EZRA_VALID_PASSWORD}`).toString("base64");
    await this.page.setExtraHTTPHeaders({Authorization: `Basic ${code}`});
    await loginPage.emailInputField.fill(process.env.EZRA_VALID_USERNAME as string);
    await loginPage.passwordInputField.fill(process.env.EZRA_VALID_PASSWORD as string);
    await expect(loginPage.submitButton).not.toHaveClass(/--appear-disabled-new/);
});

When('user clicks the submit button', async function () {
    await BrowserUtility.hoverAndSubmitForm(this.page, loginPage.submitButton);
});

Then('user should be logged in successfully', async function () {
    await expect(loginPage.getPage()).toHaveURL('https://staging-hub.ezra.com/members');
    await expect(loginPage.getPage()).toHaveTitle('Member List - Hub | Ezra US');
});


