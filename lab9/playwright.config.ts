import { defineConfig, devices } from '@playwright/test';
import { AUTH_FILES } from './tests/data/users';

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  // Режим конвеєра: test.only заборонено, повторні спроби – лише в CI
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 2 : undefined,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['allure-playwright', { resultsDir: 'allure-results' }],
  ],
  use: {
    // За замовчуванням – публічний стенд; локальний задається змінною BASE_URL
    baseURL: process.env.BASE_URL ?? 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    // Артефакти для розслідування без локального відтворення
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'setup', testMatch: /auth\.setup\.ts/ },
    {
      name: 'chromium',
      testIgnore: /problem-user\.spec\.ts/,
      use: { ...devices['Desktop Chrome'], storageState: AUTH_FILES.standard },
      dependencies: ['setup'],
    },
    {
      name: 'problem-user',
      testMatch: /problem-user\.spec\.ts/,
      use: { ...devices['Desktop Chrome'], storageState: AUTH_FILES.problem },
      dependencies: ['setup'],
    },
  ],
});
