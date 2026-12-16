import { test, expect } from './fixtures';
import { makeCustomer } from './data/factories';

test.describe('Оформлення замовлення', () => {
  // Найдовший наскрізний сценарій розбито на іменовані кроки:
  // у звітах HTML і Allure видно, на якому саме кроці сталося падіння
  test('оформлення замовлення завершується подякою', { tag: '@smoke' }, async ({
    inventoryPage, cartPage, checkoutPage,
  }) => {
    await test.step('Додати товар до кошика', async () => {
      await inventoryPage.product('Sauce Labs Bike Light').addToCart();
      await expect(inventoryPage.header.cartBadge).toHaveText('1');
    });

    await test.step('Перейти до оформлення', async () => {
      await inventoryPage.header.openCart();
      await expect(cartPage.itemNames).toHaveText(['Sauce Labs Bike Light']);
      await cartPage.checkout();
    });

    await test.step('Заповнити дані й підтвердити', async () => {
      await checkoutPage.fillCustomer(makeCustomer());
      await checkoutPage.finish();
    });

    await test.step('Перевірити сторінку подяки', async () => {
      await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    });
  });

  test('порожнє прізвище блокує оформлення', async ({
    inventoryPage, cartPage, checkoutPage,
  }) => {
    await inventoryPage.product('Sauce Labs Onesie').addToCart();
    await inventoryPage.header.openCart();
    await cartPage.checkout();
    await checkoutPage.fillCustomer(makeCustomer({ lastName: '' }));

    await expect(checkoutPage.error).toContainText(/Last Name is required/);
  });
});
