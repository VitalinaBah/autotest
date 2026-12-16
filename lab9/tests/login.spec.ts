import { test, expect } from './fixtures';
import { USERS, PASSWORD } from './data/users';

test.describe('Вхід до системи', () => {
  // Тестам входу збережений стан заважає – скидаємо його явно
  test.use({ storageState: { cookies: [], origins: [] } });

  test('успішний вхід стандартного користувача', { tag: '@smoke' }, async ({ page, loginPage }) => {
    await loginPage.loginAs(USERS.standard, PASSWORD);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(loginPage.error).toBeHidden();
  });

  test('заблокований користувач отримує повідомлення про помилку', async ({ page, loginPage }) => {
    await loginPage.loginAs(USERS.locked, PASSWORD);

    await expect(loginPage.error).toContainText(/locked out/i);
    await expect(page).not.toHaveURL(/inventory/);
  });

  test('порожні поля не пропускають до системи', async ({ loginPage }) => {
    await loginPage.loginAs('', '');

    await expect(loginPage.error).toContainText(/Username is required/i);
  });

  test('без входу каталог недоступний', { tag: '@smoke' }, async ({ page, loginPage }) => {
    await page.goto('/inventory.html');

    await expect(loginPage.error).toContainText(/only access '\/inventory\.html'/);
  });
});
