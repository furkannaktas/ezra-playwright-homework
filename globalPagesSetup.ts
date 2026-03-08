import { Page } from 'playwright';
import { LoginPage } from './pages/LoginPage';

// Import OTHER PAGES CLASSES HERE...


/**
 * Global page object declarations
 * These are exported to be accessible throughout the test suite
 */
export let page: Page;
export let loginPage: LoginPage;
// ADD OTHER PAGE CLASS REFERENCES HERE...


/**
 * Initializes all page objects with the provided Playwright Page instance
 * @param argPage - The Playwright Page object to be used for all page instances
 */
export const initElements = (argPage: Page): void => {
    // Set the global page object
    page = argPage;

    // Initialize page objects
    loginPage = new LoginPage(page);
    // INITIALIZE OTHER PAGE INSTANCES HERE...

    
}