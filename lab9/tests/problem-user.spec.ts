import { test, expect } from './fixtures';
import { makeCustomer } from './data/factories';

// Варіант 4. Виконується лише в проєкті problem-user, тобто зі
// збереженим станом .auth/problem.json. Відомі дефекти problem_user
// позначено test.fail: тест описує ПРАВИЛЬНУ поведінку й очікувано
// падає. Якщо дефект виправлять, Playwright повідомить про це.

test.describe('problem_user: збережений стан', () => {
  test('каталог відкривається без повторного входу', async ({ page, inventoryPage }) => {
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.cards).toHaveCount(6);
  });

  test('товари з парним id додаються до кошика', async ({ inventoryPage }) => {
    await inventoryPage.product('Sauce Labs Backpack').addToCart();
    await inventoryPage.product('Sauce Labs Onesie').addToCart();

    await expect(inventoryPage.header.cartBadge).toHaveText('2');
  });
});

test.describe('problem_user: відомі дефекти', () => {
  test.fail('кожен товар має власне зображення', async ({ inventoryPage }) => {
    const sources = await inventoryPage.imageSources();
    expect(new Set(sources).size).toBe(6);
  });

  test.fail('сортування за зростанням ціни', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');

    const prices = await inventoryPage.prices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test.fail('будь-який товар можна додати до кошика', async ({ inventoryPage }) => {
    await inventoryPage.product('Sauce Labs Bolt T-Shirt').addToCart();

    await expect(inventoryPage.header.cartBadge).toHaveText('1', { timeout: 2_000 });
  });

  test.fail('оформлення з коректними даними переходить до огляду', async ({
    page, inventoryPage, cartPage, checkoutPage,
  }) => {
    const customer = makeCustomer();
    await inventoryPage.product('Sauce Labs Backpack').addToCart();
    await inventoryPage.header.openCart();
    await cartPage.checkout();
    await checkoutPage.fillCustomer(customer);

    await expect(page).toHaveURL(/checkout-step-two/, { timeout: 2_000 });
  });
});
