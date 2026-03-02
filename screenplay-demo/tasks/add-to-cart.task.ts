import { Task, Wait, Duration } from '@serenity-js/core';
import { Click, Hover, PageElement, PageElements, By } from '@serenity-js/web';
import { isVisible } from '@serenity-js/web';
import { ProductListElements, ProductCardSelectors } from '../ui';
import { CartPanelElements } from '../ui';

/**
 * Task: Add the Nth product (0-based) to cart after hovering it.
 *
 * Replaces:
 *   const product = await sportsPage.productList.getNthProduct(n);
 *   await product.select(); // hover
 *   await product.addToCart();
 */
export const AddNthProductToCart = (index: number) =>
    Task.where(`#actor adds product #${index} to cart`,
        HoverOnNthProduct(index),
        ClickAddToCartOnNthProduct(index),
        Wait.upTo(Duration.ofSeconds(10))
            .until(CartPanelElements.cartItemElements.last(), isVisible()),
    );

/**
 * Task: Hover on the Nth product article to activate its action buttons.
 */
export const HoverOnNthProduct = (index: number) =>
    Task.where(`#actor hovers on product #${index}`,
        Hover.over(ProductListElements.productArticles.nth(index)),
    );

/**
 * Task: Click the add-to-cart button on the Nth product.
 */
export const ClickAddToCartOnNthProduct = (index: number) =>
    Task.where(`#actor clicks add to cart on product #${index}`,
        Click.on(
            PageElement.of(
                PageElement.located(ProductCardSelectors.addToCartButton).describedAs('add to cart button'),
                ProductListElements.productArticles.nth(index),
            ),
        ),
    );
