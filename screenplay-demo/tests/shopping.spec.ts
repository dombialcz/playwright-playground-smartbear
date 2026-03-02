import { describe, it, beforeEach } from '@serenity-js/playwright-test';
import { Ensure, contain, equals, includes, not } from '@serenity-js/assertions';
import { Task, Duration, Wait } from '@serenity-js/core';
import { Navigate, Click, Hover, Text, Page, PageElement, By, PageElements, Value, CssClasses } from '@serenity-js/web';
import { isVisible } from '@serenity-js/web';

// UI element descriptors
import {
    MenuElements,
    FilterElements,
    ProductListElements, ProductCardSelectors,
    CartPanelElements, CartItemSelectors,
    CartPageElements, CartPageRowSelectors,
    LoginElements,
    LoaderElements,
} from '../ui';

// Tasks
import {
    NavigateToSports,
    NavigateToSportsDirectly,
    FilterByPriceUpTo50,
    WaitForLoaderToDisappear,
    AddNthProductToCart,
    HoverOnNthProduct,
    ClickAddToCartOnNthProduct,
    NavigateToCart,
    GoToCartFromPanel,
    IncreaseCartItemQuantity,
    ProceedToCheckout,
    Login,
} from '../tasks';

// Questions
import {
    ProductArticleCount,
    NthProductName,
    NthProductPrice,
    ProductDescriptionByName,
    NthProductArticleCssClasses,
    CartPanelItemCount,
    CartPanelSubtotalText,
    CartPanelItemName,
    CartPanelItemUnitPrice,
    CartPageItemCount,
    CartPageSubtotalText,
    CartPageTotalText,
    CartPageItemName,
    CartPageItemUnitPrice,
    CartPageItemSubtotal,
    CartPageItemQuantity,
    LoginValidationErrorText,
} from '../questions';

// ──────────────────────────────────────────────────────────────────────────────
// Navigation tests
// ──────────────────────────────────────────────────────────────────────────────

describe('Sports section navigation tests @nav', () => {

    describe('Navigation', () => {

        beforeEach(async ({ actor }) => {
            await actor.attemptsTo(
                Navigate.to('/'),
            );
        });

        it('should go to sports page and order basketball', async ({ actor }) => {
            await actor.attemptsTo(
                Click.on(MenuElements.sportsNavLink),
                FilterByPriceUpTo50(),
            );

            await actor.attemptsTo(
                Ensure.that(
                    ProductDescriptionByName('High School Game Basketball'),
                    equals('For all positions on all levels, match day and every day'),
                ),
            );
        });

        it('should verify amount of products displayed', async ({ actor }) => {
            const expectedArticles = 4;

            await actor.attemptsTo(
                Click.on(MenuElements.sportsNavLink),
                FilterByPriceUpTo50(),
                Wait.upTo(Duration.ofSeconds(10))
                    .until(ProductListElements.productArticles.first(), isVisible()),
                Ensure.that(ProductArticleCount(), equals(expectedArticles)),
            );
        });
    });
});

// ──────────────────────────────────────────────────────────────────────────────
// Action tests — Cart and checkout
// ──────────────────────────────────────────────────────────────────────────────

describe('Sports section action tests @action', () => {

    describe('Cart and checkout', () => {

        beforeEach(async ({ actor }) => {
            // Navigate to cart and clear it
            await actor.attemptsTo(
                Navigate.to('/cart'),
            );

            // Check if cart has items and clear them
            const itemCount = await actor.answer(CartPageItemCount());
            if (itemCount > 0) {
                // Clear items by clicking remove on each row
                for (let i = itemCount - 1; i >= 0; i--) {
                    const removeBtn = PageElement.of(
                        PageElement.located(CartPageRowSelectors.removeButton).describedAs('remove button'),
                        CartPageElements.cartRows.first(),
                    );
                    await actor.attemptsTo(
                        Click.on(removeBtn),
                        WaitForLoaderToDisappear(),
                    );
                }
            }

            // Navigate to sports page
            await actor.attemptsTo(
                Navigate.to('/sports'),
            );
        });

        it('should add first product to cart after hover', async ({ actor }) => {
            // Step 1: Filter and verify products are visible
            await actor.attemptsTo(
                Click.on(MenuElements.sportsNavLink),
                FilterByPriceUpTo50(),
                Wait.upTo(Duration.ofSeconds(10))
                    .until(ProductListElements.productArticles.first(), isVisible()),
                Ensure.that(ProductListElements.productArticles.first(), isVisible()),
            );

            // Step 2: Hover on first product and verify it becomes active
            await actor.attemptsTo(
                Ensure.that(CssClasses.of(ProductListElements.productArticles.first()), not(contain('active'))),
                Hover.over(ProductListElements.productArticles.first()),
                Wait.upTo(Duration.ofSeconds(5))
                    .until(CssClasses.of(ProductListElements.productArticles.first()), contain('active')),
                Ensure.that(CssClasses.of(ProductListElements.productArticles.first()), contain('active')),
            );

            // Step 3: Add product to cart and verify cart panel shows 1 item
            const addToCartBtn = PageElement.of(
                PageElement.located(ProductCardSelectors.addToCartButton).describedAs('add to cart button'),
                ProductListElements.productArticles.first(),
            );
            await actor.attemptsTo(
                Click.on(addToCartBtn),
                Wait.upTo(Duration.ofSeconds(10))
                    .until(CartPanelElements.cartItemElements.first(), isVisible()),
                Ensure.that(CartPanelItemCount(), equals(1)),
            );
        });

        // Skipped — data can change
        it.skip('should verify added product is in cart', async ({ actor }) => {
            const productName = 'Titleist Pro V1x';
            const productPrice = '$2.10 excl tax';

            await actor.attemptsTo(
                Click.on(MenuElements.sportsNavLink),
                FilterByPriceUpTo50(),
                Wait.upTo(Duration.ofSeconds(10))
                    .until(ProductListElements.productArticles.first(), isVisible()),
                HoverOnNthProduct(0),
                ClickAddToCartOnNthProduct(0),
                Wait.upTo(Duration.ofSeconds(10))
                    .until(CartPanelElements.panel, isVisible()),
            );

            // Verify cart item details
            await actor.attemptsTo(
                Ensure.that(CartPanelItemName(0), equals(productName)),
                Ensure.that(CartPanelItemUnitPrice(0), includes(productPrice)),
                Ensure.that(CartPanelItemCount(), equals(1)),
            );
        });

        it('should navigate to cart and verify all cart data', async ({ actor }) => {
            // Step 1: Add product to cart
            await actor.attemptsTo(
                FilterByPriceUpTo50(),
                Wait.upTo(Duration.ofSeconds(10))
                    .until(ProductListElements.productArticles.first(), isVisible()),
            );

            // Get product info before adding to cart
            const productName = await actor.answer(NthProductName(0));
            const rawPrice = await actor.answer(NthProductPrice(0));
            const productPrice = rawPrice.replace(/\s+/g, ' ').replace(' excl tax', '').trim();

            // Parse numeric price value
            const priceMatch = rawPrice.match(/\$?(\d+\.?\d*)/);
            const expectedPriceValue = priceMatch ? parseFloat(priceMatch[1]) : 0;

            // Hover and add to cart
            await actor.attemptsTo(
                Hover.over(ProductListElements.productArticles.first()),
            );

            const addToCartBtn = PageElement.of(
                PageElement.located(ProductCardSelectors.addToCartButton).describedAs('add to cart button'),
                ProductListElements.productArticles.first(),
            );

            await actor.attemptsTo(
                Click.on(addToCartBtn),
                Wait.upTo(Duration.ofSeconds(10))
                    .until(CartPanelElements.panel, isVisible()),
            );

            // Soft-check panel subtotal (live site totals may include tax)
            const { expect: pwExpect } = await import('@playwright/test');
            const panelSubtotal = await actor.answer(CartPanelSubtotalText());
            pwExpect.soft(panelSubtotal, 'Panel subtotal should contain product price').toContain(productPrice);

            // Step 2: Navigate to cart page and verify initial cart data
            await actor.attemptsTo(
                Click.on(CartPanelElements.goToCartButton),
            );

            // Verify cart page data — price assertions are soft (live site data may vary)
            const pageTotal = await actor.answer(CartPageTotalText());
            pwExpect.soft(pageTotal, 'Cart total should contain product price').toContain(productPrice);

            const actualCartItemName = await actor.answer(CartPageItemName(0));
            pwExpect.soft(actualCartItemName, 'Cart item name should match added product').toBe(productName);

            const actualUnitPrice = await actor.answer(CartPageItemUnitPrice(0));
            pwExpect.soft(actualUnitPrice, 'Cart item unit price should match').toBe(`${productPrice} excl tax`);

            const actualSubtotal = await actor.answer(CartPageSubtotalText());
            pwExpect.soft(actualSubtotal, 'Cart subtotal should match product price').toBe(`${productPrice} excl tax`);

            await actor.attemptsTo(
                Ensure.that(CartPageElements.shippingValue, isVisible()),
                Ensure.that(CartPageElements.taxValue, isVisible()),
            );

            // Step 3: Increase quantity to 2
            await actor.attemptsTo(
                IncreaseCartItemQuantity(0),
                Ensure.that(CartPageItemQuantity(0), equals('2')),
            );

            // Step 4: Verify data updates after quantity increase
            const expectedItemSubtotal = expectedPriceValue * 2;

            const itemSubtotalText = await actor.answer(CartPageItemSubtotal(0));
            const itemSubtotalMatch = itemSubtotalText.match(/\$?(\d+\.?\d*)/);
            const actualItemSubtotal = itemSubtotalMatch ? parseFloat(itemSubtotalMatch[1]) : 0;

            const orderSubtotalText = await actor.answer(CartPageSubtotalText());
            const orderSubtotalMatch = orderSubtotalText.match(/\$?(\d+\.?\d*)/);
            const actualOrderSubtotal = orderSubtotalMatch ? parseFloat(orderSubtotalMatch[1]) : 0;

            const totalText = await actor.answer(CartPageTotalText());
            const totalMatch = totalText.match(/\$?(\d+\.?\d*)/);
            const actualTotal = totalMatch ? parseFloat(totalMatch[1]) : 0;

            // Use native expect for numeric comparisons
            pwExpect.soft(actualItemSubtotal, 'Item subtotal should be 2x the unit price').toBe(expectedItemSubtotal);
            pwExpect.soft(actualOrderSubtotal, 'Order subtotal should match item subtotal').toBe(expectedItemSubtotal);
            pwExpect.soft(actualTotal, 'Total should be >= subtotal').toBeGreaterThanOrEqual(expectedItemSubtotal);

            // Step 5: Proceed to checkout — verify login is required
            await actor.attemptsTo(
                ProceedToCheckout(),
                Wait.upTo(Duration.ofSeconds(10))
                    .until(LoginElements.pageTitle, isVisible()),
                Ensure.that(LoginElements.pageTitle, isVisible()),
                Ensure.that(LoginElements.loginButton, isVisible()),
            );

            // Step 6: Verify login validation error with bad credentials
            const expectedErrorMessage = 'credentials provided are incorrect';
            await actor.attemptsTo(
                Login('test@example.com', 'wrongpassword'),
                Wait.upTo(Duration.ofSeconds(10))
                    .until(LoginElements.validationSummary, isVisible()),
                Ensure.that(LoginElements.validationSummary, isVisible()),
                Ensure.that(LoginValidationErrorText(), includes(expectedErrorMessage)),
            );
        });
    });
});
