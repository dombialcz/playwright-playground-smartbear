import { Task, Wait, Duration, Interaction } from '@serenity-js/core';
import { BrowseTheWeb } from '@serenity-js/web';
import { isVisible } from '@serenity-js/web';
import { not } from '@serenity-js/assertions';
import { PlaywrightPage } from '@serenity-js/playwright';
import { LoaderElements } from '../ui';

/**
 * Task: Filter products by price — clicks the "up to $50" price radio (3rd radio).
 *
 * The original POM used: filter.priceUpTo50.click({ force: true })
 * Serenity/JS Click doesn't support { force: true }, so we use a custom Interaction
 * that accesses the native Playwright page to perform the force-click.
 */
export const FilterByPriceUpTo50 = () =>
    Task.where('#actor filters products by price up to $50',
        ForceClickPriceUpTo50(),
        WaitForLoaderToDisappear(),
    );

/**
 * Custom Interaction: Force-click the price up to $50 radio button.
 * Uses native Playwright page to bypass Serenity/JS's actionability checks,
 * because the radio input is visually hidden behind label styling.
 */
const ForceClickPriceUpTo50 = () =>
    Interaction.where('#actor clicks on price up to $50 radio button', async actor => {
        const page = await BrowseTheWeb.as(actor).currentPage() as PlaywrightPage;
        const nativePage = await page.nativePage();
        await nativePage.locator('#facet-body-price input[type="radio"]').nth(2).click({ force: true });
    });

/**
 * Task: Wait for the ajax loader/spinner to appear and then disappear.
 *
 * Replaces: loader.waitForLoad()
 */
export const WaitForLoaderToDisappear = () =>
    Task.where('#actor waits for the loader to disappear',
        Wait.upTo(Duration.ofSeconds(10))
            .until(LoaderElements.spinner, not(isVisible())),
    );
