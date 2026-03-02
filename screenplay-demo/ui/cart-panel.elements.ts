import { By, PageElement, PageElements } from '@serenity-js/web';

/**
 * UI elements for the offcanvas cart side panel.
 * Replaces: page-objects/elements/cart.element.ts
 */
export class CartPanelElements {

    static readonly panel = PageElement
        .located(By.id('offcanvas-cart'))
        .describedAs('cart side panel');

    // Tabs
    static readonly cartTab = PageElement
        .located(By.id('cart-tab'))
        .describedAs('cart tab');

    static readonly wishlistTab = PageElement
        .located(By.id('wishlist-tab'))
        .describedAs('wishlist tab');

    static readonly compareTab = PageElement
        .located(By.id('compare-tab'))
        .describedAs('compare tab');

    // Badges
    static readonly cartItemsCountBadge = PageElement
        .located(By.css('#offcanvas-cart [data-bind-to="CartItemsCount"]'))
        .describedAs('cart items count badge');

    // Cart content
    static readonly cartContent = PageElement
        .located(By.id('occ-cart'))
        .describedAs('cart content area');

    static readonly cartItems = PageElement
        .located(By.css('.offcanvas-cart-items'))
        .describedAs('cart items container');

    static readonly cartItemElements = PageElements
        .located(By.css('#offcanvas-cart .offcanvas-cart-item'))
        .describedAs('cart item entries');

    // Footer
    static readonly subtotalPrice = PageElement
        .located(By.css('#offcanvas-cart .sub-total.price'))
        .describedAs('cart panel subtotal price');

    static readonly goToCartButton = PageElement
        .located(By.css('#offcanvas-cart a[href="/cart"]'))
        .describedAs('go to cart button');

    static readonly checkoutButton = PageElement
        .located(By.css('#offcanvas-cart .btn-action'))
        .describedAs('checkout button');

    // Success alert
    static readonly successAlert = PageElement
        .located(By.css('#offcanvas-cart .alert-success'))
        .describedAs('cart success alert');
}

/**
 * Selectors for sub-elements within a single offcanvas cart item.
 */
export class CartItemSelectors {
    static readonly productName = By.css('a.name');
    static readonly productImage = By.css('.img-center-container img');
    static readonly quantityInput = By.css('input[name="item.EnteredQuantity"]');
    static readonly decreaseButton = By.css('.bootstrap-touchspin-down');
    static readonly increaseButton = By.css('.bootstrap-touchspin-up');
    static readonly unitPrice = By.css('.unit-price');
    static readonly removeButton = By.css('a.remove[data-action="remove"]');
}
