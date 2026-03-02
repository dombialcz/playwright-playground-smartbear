import { Task, Wait, Duration } from '@serenity-js/core';
import { Navigate, Click, Page } from '@serenity-js/web';
import { includes } from '@serenity-js/assertions';
import { MenuElements } from '../ui';

/**
 * Task: Navigate to Sports page from homepage via the main navigation.
 *
 * Replaces: page.goto('/') + menu.sportsNav.click()
 */
export const NavigateToSports = () =>
    Task.where('#actor navigates to the Sports page',
        Navigate.to('/'),
        Click.on(MenuElements.sportsNavLink),
    );

/**
 * Task: Navigate directly to the Sports page by URL.
 *
 * Replaces: sportsPage.navigate()
 */
export const NavigateToSportsDirectly = () =>
    Task.where('#actor navigates directly to the Sports page',
        Navigate.to('/sports'),
    );
