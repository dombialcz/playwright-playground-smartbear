import { Text } from '@serenity-js/web';
import { LoginElements } from '../ui';

/**
 * Question: Is the validation summary visible? (answered by Ensure + isVisible)
 * The element itself is exported from LoginElements — use in Ensure.that(LoginElements.validationSummary, isVisible()).
 */

/**
 * Question: The validation error message text.
 */
export const LoginValidationErrorText = () =>
    Text.of(LoginElements.validationErrorMessage)
        .describedAs('the login validation error message');

/**
 * Question: The login page title text.
 */
export const LoginPageTitleText = () =>
    Text.of(LoginElements.pageTitle)
        .describedAs('the login page title');
