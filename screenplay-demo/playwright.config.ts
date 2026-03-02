import type { PlaywrightTestConfig } from '@serenity-js/playwright-test';
import { devices } from '@playwright/test';

const config: PlaywrightTestConfig = {
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html'],
    ['@serenity-js/console-reporter'],
  ],
  use: {
    baseURL: 'https://bearstore-testsite.smartbear.com/',
    trace: 'on-first-retry',

    crew: [
      '@serenity-js/console-reporter',
    ],

    defaultActorName: 'Shopper',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
};

export default config;
