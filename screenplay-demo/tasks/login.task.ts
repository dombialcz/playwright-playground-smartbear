import { Task } from '@serenity-js/core';
import { Click, Enter, Clear } from '@serenity-js/web';
import { LoginElements } from '../ui';

/**
 * Task: Log in with the given credentials.
 *
 * Replaces: loginPage.login(email, password)
 */
export const Login = (usernameOrEmail: string, password: string) =>
    Task.where(`#actor logs in as ${usernameOrEmail}`,
        Clear.theValueOf(LoginElements.usernameOrEmailInput),
        Enter.theValue(usernameOrEmail).into(LoginElements.usernameOrEmailInput),
        Clear.theValueOf(LoginElements.passwordInput),
        Enter.theValue(password).into(LoginElements.passwordInput),
        Click.on(LoginElements.loginButton),
    );
