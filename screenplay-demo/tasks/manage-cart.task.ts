import { Task, Wait, Duration } from '@serenity-js/core';
import { Click, Navigate, PageElement, By } from '@serenity-js/web';
import { isVisible } from '@serenity-js/web';
import { not } from '@serenity-js/assertions';
import { CartPageElements, CartPageRowSelectors } from '../ui';
import { CartPanelElements } from '../ui';
import { LoaderElements } from '../ui';

/**
 * Task: Navigate to the cart page.
 *
 * Replaces: cartPage.navigate()
 */
export const NavigateToCart = () =>
    Task.where('#actor navigates to the cart page',
        Navigate.to('/cart'),
    );

/**
 * Task: Go to cart page by clicking the "Go to cart" button in the cart side panel.
 *
 * Replaces: sportsPage.cart.goToCart()
 */
export const GoToCartFromPanel = () =>
    Task.where('#actor goes to cart page from the cart panel',
        Click.on(CartPanelElements.goToCartButton),
    );

/**
 * Task: Clear all items from the cart page by repeatedly removing the first item.
 *
 * Replaces: cartPage.clearAllItems()
 * Note: actual loop is handled procedurally in the test since Serenity tasks are declarative.
 */
export const ClearAllCartItems = () =>
    Task.where('#actor clears all cart items',
        // Placeholder — loop handled in test beforeEach
    );

/**
 * Task: Increase quantity of the Nth cart row item.
 *
 * Replaces: cartItem.increaseQuantity()
 */
export const IncreaseCartItemQuantity = (index: number) =>
    Task.where(`#actor increases quantity of cart item #${index}`,
        Click.on(
            PageElement.of(
                PageElement.located(CartPageRowSelectors.increaseButton).describedAs('increase quantity button'),
                CartPageElements.cartRows.nth(index),
            ),
        ),
        WaitForCartLoader(),
    );

/**
 * Task: Click the checkout button on the cart page.
 *
 * Replaces: cartPage.proceedToCheckout()
 */
export const ProceedToCheckout = () =>
    Task.where('#actor proceeds to checkout',
        Click.on(CartPageElements.checkoutButton),
    );

/**
 * Internal: wait for the cart page loader to finish.
 */
const WaitForCartLoader = () =>
    Task.where('#actor waits for cart loader',
        Wait.upTo(Duration.ofSeconds(10))
            .until(LoaderElements.spinner, not(isVisible())),
    );
