import { By, PageElement, PageElements } from '@serenity-js/web';

/**
 * UI elements for the main navigation header/menu.
 * Replaces: page-objects/elements/menu.element.ts
 */
export class MenuElements {

    static readonly header = PageElement.located(By.id('header')).describedAs('site header');

    // Main navigation
    static readonly menuMain = PageElement.located(By.id('menu-main')).describedAs('main navigation');

    static sportsNavLink = PageElement
        .located(By.css('#menu-main a[href*="/sports"]'))
        .describedAs('Sports navigation link');

    // Shopbar cart
    static readonly cartButton = PageElement
        .located(By.css('#shopbar-cart a.shopbar-button'))
        .describedAs('shopbar cart button');

    static readonly cartItemsCount = PageElement
        .located(By.css('#shopbar-cart [data-bind-to="CartItemsCount"]'))
        .describedAs('cart items count badge');
}
