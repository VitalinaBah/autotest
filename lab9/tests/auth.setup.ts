import { test as setup, expect } from '@playwright/test';
import { LoginPage } from './pages/login.page';
import { USERS, PASSWORD, AUTH_FILES } from './data/users';

// Вхід виконується один раз на користувача; стан сесії (cookie
// session-username і localStorage) зберігається у файл
for (const role of ['standard', 'problem'] as const) {
  setup(`вхід: ${USERS[role]}`, async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.loginAs(USERS[role], PASSWORD);
    await expect(page).toHaveURL(/inventory/);
    await page.context().storageState({ path: AUTH_FILES[role] });
  });
}
