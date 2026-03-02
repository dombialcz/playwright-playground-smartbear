import { By, PageElement, PageElements } from '@serenity-js/web';

/**
 * UI elements for the product listing container on category pages.
 * Replaces: page-objects/elements/product-list.element.ts
 */
export class ProductListElements {

    static readonly container = PageElement
        .located(By.css('.product-list-container'))
        .describedAs('product list container');

    static readonly itemCount = PageElement
        .located(By.css('.search-hitcount'))
        .describedAs('product item count');

    static readonly productGrid = PageElement
        .located(By.css('.artlist'))
        .describedAs('product grid');

    static readonly productArticles = PageElements
        .located(By.css('.artlist article.art'))
        .describedAs('product articles');

    // Sort / page size controls
    static readonly sortDropdown = PageElement
        .located(By.id('artlist-action-sort'))
        .describedAs('sort dropdown');

    static readonly pageSizeDropdown = PageElement
        .located(By.id('artlist-action-pagesize'))
        .describedAs('page size dropdown');
}

/**
 * Selectors for sub-elements within a single product article card.
 * These are used relative to a product article root.
 */
export class ProductCardSelectors {
    static readonly name = By.css('.art-name a span');
    static readonly link = By.css('.art-name a');
    static readonly image = By.css('.art-picture img');
    static readonly brand = By.css('.art-brand span');
    static readonly description = By.css('.art-description');
    static readonly currentPrice = By.css('.art-price');
    static readonly oldPrice = By.css('.art-oldprice');
    static readonly discountBadge = By.css('.art-badges .badge-danger');
    static readonly deliveryTime = By.css('.delivery-time span[dir="auto"]');
    static readonly addToCartButton = By.css('[data-type="cart"]');
    static readonly addToWishlistButton = By.css('[data-type="wishlist"]');
    static readonly addToCompareButton = By.css('[data-type="compare"]');
}

export enum SortOption {
    FEATURED = 'Featured',
    NAME_A_TO_Z = 'Name: A to Z',
    NAME_Z_TO_A = 'Name: Z to A',
    PRICE_LOW_TO_HIGH = 'Price: Low to High',
    PRICE_HIGH_TO_LOW = 'Price: High to Low',
    NEWEST_ARRIVALS = 'Newest Arrivals',
}

export enum PageSize {
    SIZE_12 = '12',
    SIZE_24 = '24',
    SIZE_36 = '36',
    SIZE_48 = '48',
    SIZE_72 = '72',
    SIZE_120 = '120',
}
