import { By, PageElement, PageElements } from '@serenity-js/web';

/**
 * UI elements for active filters display.
 * Replaces: page-objects/elements/active-filters.element.ts
 */
export class ActiveFilterElements {

    static readonly container = PageElement
        .located(By.css('.active-filters-container'))
        .describedAs('active filters container');

    static readonly filterItems = PageElements
        .located(By.css('.active-filters li.active-filter-item:not(.active-filter-item-clear)'))
        .describedAs('active filter items');

    static readonly removeAllButton = PageElement
        .located(By.css('.active-filter-item-clear a'))
        .describedAs('remove all filters button');
}
