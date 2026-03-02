import { Question } from '@serenity-js/core';
import { Text, Value, PageElement, BrowseTheWeb } from '@serenity-js/web';
import { PlaywrightPage } from '@serenity-js/playwright';
import { CartPageElements, CartPageRowSelectors } from '../ui';

/**
 * Question: How many rows are in the cart page?
 */
export const CartPageItemCount = () =>
    CartPageElements.cartRows.count()
        .describedAs('the number of rows in the cart page');

/**
 * Question: The subtotal text on the cart page (e.g., "$2.10 excl tax").
 */
export const CartPageSubtotalText = () =>
    Text.of(CartPageElements.subtotalValue)
        .describedAs('the cart page subtotal');

/**
 * Question: The total text on the cart page.
 */
export const CartPageTotalText = () =>
    Text.of(CartPageElements.totalValue)
        .describedAs('the cart page total');

/**
 * Question: The shipping value text.
 */
export const CartPageShippingText = () =>
    Text.of(CartPageElements.shippingValue)
        .describedAs('the cart page shipping value');

/**
 * Question: The tax value text.
 */
export const CartPageTaxText = () =>
    Text.of(CartPageElements.taxValue)
        .describedAs('the cart page tax value');

/**
 * Question: The name of the Nth cart row item.
 */
export const CartPageItemName = (index: number) =>
    Text.of(
        PageElement.of(
            PageElement.located(CartPageRowSelectors.productName).describedAs('product name'),
            CartPageElements.cartRows.nth(index),
        )
    ).describedAs(`the name of cart page item #${index}`);

/**
 * Question: The unit price text of the Nth cart row item.
 * Uses native Playwright because the cart row has multiple .cart-col-price elements
 * and we need .first() before locating .price within it (matching the original POM).
 */
export const CartPageItemUnitPrice = (index: number) =>
    Question.about(`the unit price of cart page item #${index}`, async actor => {
        const page = await BrowseTheWeb.as(actor).currentPage() as PlaywrightPage;
        const nativePage = await page.nativePage();
        const row = nativePage.locator('#cart-items.cart .cart-body .cart-row').nth(index);
        const unitPrice = row.locator('.cart-col-price').first().locator('.price');
        const text = await unitPrice.innerText();
        return text.trim();
    });

/**
 * Question: The subtotal text of the Nth cart row item.
 */
export const CartPageItemSubtotal = (index: number) =>
    Text.of(
        PageElement.of(
            PageElement.located(CartPageRowSelectors.subtotal).describedAs('item subtotal'),
            CartPageElements.cartRows.nth(index),
        )
    ).describedAs(`the subtotal of cart page item #${index}`);

/**
 * Question: The quantity value of the Nth cart row item.
 */
export const CartPageItemQuantity = (index: number) =>
    Value.of(
        PageElement.of(
            PageElement.located(CartPageRowSelectors.quantityInput).describedAs('quantity input'),
            CartPageElements.cartRows.nth(index),
        )
    ).describedAs(`the quantity of cart page item #${index}`);
