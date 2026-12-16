import { defineConfig, devices } from '@playwright/test';
import { AUTH_FILES } from './tests/data/users';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    // За замовчуванням – публічний стенд; локальний задається змінною BASE_URL
    baseURL: process.env.BASE_URL ?? 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    trace: 'retain-on-failure',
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
      // Варіант 4: окремий файл стану й окремий проєкт для problem_user
      name: 'problem-user',
      testMatch: /problem-user\.spec\.ts/,
      use: { ...devices['Desktop Chrome'], storageState: AUTH_FILES.problem },
      dependencies: ['setup'],
    },
  ],
});
