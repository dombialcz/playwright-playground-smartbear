import { By, PageElement } from '@serenity-js/web';

/**
 * UI element for the loading spinner overlay.
 * Replaces: page-objects/elements/loader.element.ts
 */
export class LoaderElements {

    static readonly spinner = PageElement
        .located(By.css('.spinner.active'))
        .describedAs('loading spinner');
}
