import { By, PageElement } from '@serenity-js/web';

/**
 * UI elements for the Login page (/login).
 * Replaces: page-objects/login.page.ts
 */
export class LoginElements {

    static readonly pageTitle = PageElement
        .located(By.css('.page-title h1'))
        .describedAs('login page title');

    static readonly signInBox = PageElement
        .located(By.css('.login-box'))
        .describedAs('sign-in box');

    static readonly usernameOrEmailInput = PageElement
        .located(By.id('UsernameOrEmail'))
        .describedAs('username or email input');

    static readonly passwordInput = PageElement
        .located(By.id('Password'))
        .describedAs('password input');

    static readonly rememberMeCheckbox = PageElement
        .located(By.id('RememberMe'))
        .describedAs('remember me checkbox');

    static readonly loginButton = PageElement
        .located(By.css('.btn-login'))
        .describedAs('login button');

    static readonly forgotPasswordLink = PageElement
        .located(By.css('a[href="/customer/passwordrecovery"]'))
        .describedAs('forgot password link');

    // Validation messages
    static readonly validationSummary = PageElement
        .located(By.css('.validation-summary-errors'))
        .describedAs('validation error summary');

    static readonly validationErrorMessage = PageElement
        .located(By.css('.validation-summary-errors ul li'))
        .describedAs('validation error message');
}
