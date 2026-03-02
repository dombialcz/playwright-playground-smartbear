import { Question } from '@serenity-js/core';
import { Text, CssClasses, PageElement, PageElements, By } from '@serenity-js/web';
import { ProductListElements, ProductCardSelectors } from '../ui';

/**
 * Question: How many product articles are displayed?
 */
export const ProductArticleCount = () =>
    ProductListElements.productArticles.count()
        .describedAs('the number of product articles displayed');

/**
 * Question: the text of the item count element (e.g., "1-4 of 4")
 */
export const ProductItemCountText = () =>
    Text.of(ProductListElements.itemCount)
        .describedAs('the product item count text');

/**
 * Question: the name of the Nth product (0-based).
 */
export const NthProductName = (index: number) =>
    Text.of(
        PageElement.of(
            PageElement.located(ProductCardSelectors.name).describedAs('product name'),
            ProductListElements.productArticles.nth(index),
        )
    ).describedAs(`the name of product #${index}`);

/**
 * Question: the description of a product found by name.
 * Uses PageElements.where() with Text MetaQuestion + includes expectation.
 */
export const ProductDescriptionByName = (productName: string) => {
    // Use where() to filter articles by name, then get description from the first match
    const article = ProductListElements.productArticles
        .where(
            Text.of(PageElement.located(ProductCardSelectors.name).describedAs('product name')),
            includes(productName),
        )
        .first();

    return Text.of(
        PageElement.of(
            PageElement.located(ProductCardSelectors.description).describedAs('product description'),
            article,
        )
    ).describedAs(`the description of "${productName}"`);
};

/**
 * Question: the price text of the Nth product.
 */
export const NthProductPrice = (index: number) =>
    Text.of(
        PageElement.of(
            PageElement.located(ProductCardSelectors.currentPrice).describedAs('product price'),
            ProductListElements.productArticles.nth(index),
        )
    ).describedAs(`the price of product #${index}`);

/**
 * Question: CSS classes of the Nth product article (for checking 'active' class on hover).
 */
export const NthProductArticleCssClasses = (index: number) =>
    CssClasses.of(ProductListElements.productArticles.nth(index))
        .describedAs(`CSS classes of product article #${index}`);

// Import includes from assertions
import { includes } from '@serenity-js/assertions';
