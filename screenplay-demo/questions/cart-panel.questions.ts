import { Question } from '@serenity-js/core';
import { Text, PageElement } from '@serenity-js/web';
import { CartPanelElements, CartItemSelectors } from '../ui';

/**
 * Question: How many items are in the offcanvas cart panel?
 */
export const CartPanelItemCount = () =>
    CartPanelElements.cartItemElements.count()
        .describedAs('the number of items in the cart panel');

/**
 * Question: The subtotal price text shown in the cart panel.
 */
export const CartPanelSubtotalText = () =>
    Text.of(CartPanelElements.subtotalPrice)
        .describedAs('the cart panel subtotal price');

/**
 * Question: The name of the Nth item in the cart panel.
 */
export const CartPanelItemName = (index: number) =>
    Text.of(
        PageElement.of(
            PageElement.located(CartItemSelectors.productName).describedAs('product name'),
            CartPanelElements.cartItemElements.nth(index),
        )
    ).describedAs(`the name of cart panel item #${index}`);

/**
 * Question: The unit price text of the Nth cart panel item.
 */
export const CartPanelItemUnitPrice = (index: number) =>
    Text.of(
        PageElement.of(
            PageElement.located(CartItemSelectors.unitPrice).describedAs('unit price'),
            CartPanelElements.cartItemElements.nth(index),
        )
    ).describedAs(`the unit price of cart panel item #${index}`);
