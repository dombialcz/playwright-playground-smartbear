import { By, PageElement, PageElements } from '@serenity-js/web';

/**
 * UI elements for the Cart page (/cart).
 * Replaces: page-objects/cart.page.ts
 */
export class CartPageElements {

    // Main container
    static readonly cartContent = PageElement
        .located(By.css('.order-summary-content.cart-content'))
        .describedAs('cart page content');

    static readonly cartForm = PageElement
        .located(By.css('form[action="/cart"]'))
        .describedAs('cart form');

    static readonly cartItemsContainer = PageElement
        .located(By.css('#cart-items.cart'))
        .describedAs('cart items container');

    // Cart rows
    static readonly cartBody = PageElement
        .located(By.css('#cart-items.cart .cart-body'))
        .describedAs('cart body');

    static readonly cartRows = PageElements
        .located(By.css('#cart-items.cart .cart-body .cart-row'))
        .describedAs('cart rows');

    // Order totals
    static readonly orderTotals = PageElement
        .located(By.id('order-totals'))
        .describedAs('order totals section');

    static readonly subtotalValue = PageElement
        .located(By.css('.cart-summary-subtotal .cart-summary-value'))
        .describedAs('subtotal value');

    static readonly shippingValue = PageElement
        .located(By.css('.cart-summary-shipping .cart-summary-value'))
        .describedAs('shipping value');

    static readonly taxValue = PageElement
        .located(By.css('.cart-summary-tax .cart-summary-value'))
        .describedAs('tax value');

    static readonly totalValue = PageElement
        .located(By.css('.cart-summary-total .cart-summary-value'))
        .describedAs('total value');

    // Action buttons
    static readonly continueShoppingButton = PageElement
        .located(By.css('button[name="continueshopping"]'))
        .describedAs('continue shopping button');

    static readonly checkoutButton = PageElement
        .located(By.css('button#checkout'))
        .describedAs('checkout button');

    // Loader/spinner
    static readonly spinner = PageElement
        .located(By.css('.spinner.active'))
        .describedAs('loading spinner');
}

/**
 * Selectors for sub-elements within a single cart page row.
 */
export class CartPageRowSelectors {
    static readonly productLink = By.css('.cart-item-link');
    static readonly productName = By.css('.cart-item-link');
    static readonly productImage = By.css('.cart-item-img img');
    static readonly unitPrice = By.css('.cart-col-price .price');
    static readonly quantityInput = By.css('.cart-col-qty .qty-input input');
    static readonly increaseButton = By.css('.cart-col-qty .bootstrap-touchspin-up');
    static readonly decreaseButton = By.css('.cart-col-qty .bootstrap-touchspin-down');
    static readonly subtotal = By.css('.cart-col-subtotal .price');
    static readonly removeButton = By.css('a[data-action="remove"]');
}
