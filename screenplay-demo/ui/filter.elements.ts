import { By, PageElement, PageElements } from '@serenity-js/web';

/**
 * UI elements for the faceted search filter sidebar.
 * Replaces: page-objects/elements/filter.element.ts
 */
export class FilterElements {

    static readonly container = PageElement
        .located(By.css('.faceted-search-container'))
        .describedAs('filter container');

    // Price section
    static readonly priceSection = PageElement
        .located(By.id('facet-body-price'))
        .describedAs('price filter section');

    static readonly priceRadioButtons = PageElements
        .located(By.css('#facet-body-price input[type="radio"]'))
        .describedAs('price filter radio buttons');

    // The "up to $50" radio is the 3rd radio (index 2) in the price section
    static readonly priceUpTo50 = PageElement
        .located(By.css('#facet-body-price label:nth-of-type(3) input[type="radio"]'))
        .describedAs('price up to $50 filter');

    // Rating section
    static readonly ratingSection = PageElement
        .located(By.id('facet-body-rating'))
        .describedAs('rating filter section');

    // Delivery time section
    static readonly deliveryTimeSection = PageElement
        .located(By.id('facet-body-deliveryid'))
        .describedAs('delivery time filter section');
}

/**
 * Enums preserved from the original POM
 */
export enum PriceRange {
    UP_TO_10 = 'up to $10.00',
    UP_TO_25 = 'up to $25.00',
    UP_TO_50 = 'up to $50.00',
    UP_TO_100 = 'up to $100.00',
    UP_TO_250 = 'up to $250.00',
    UP_TO_500 = 'up to $500.00',
    UP_TO_1000 = 'up to $1,000.00',
}

export enum Rating {
    FOUR_PLUS = '4 stars & more',
    THREE_PLUS = '3 stars & more',
    TWO_PLUS = '2 stars & more',
    ONE_PLUS = '1 star & more',
}

export enum DeliveryTime {
    AVAILABLE = 'available and ready to ship',
    DAYS_2_TO_5 = '2-5 woking days',
    DAYS_7 = '7 working days',
}
