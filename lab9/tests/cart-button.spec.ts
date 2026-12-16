import { test, expect } from './fixtures';

// Індивідуальне завдання ЛР6 (варіант 4) після рефакторингу
const PRODUCT = 'Sauce Labs Backpack';

test.describe('Стан кнопки кошика', () => {
  test('після «Add to cart» кнопка змінюється на «Remove»', async ({ inventoryPage }) => {
    const card = inventoryPage.product(PRODUCT);
    await expect(card.addButton).toBeVisible();
    await expect(card.removeButton).toHaveCount(0);

    await card.addToCart();

    await expect(card.removeButton).toBeVisible();
    await expect(card.addButton).toHaveCount(0);
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
  });

  test('стан «Remove» зберігається після повернення з кошика', async ({
    inventoryPage, cartPage,
  }) => {
    const card = inventoryPage.product(PRODUCT);
    await card.addToCart();

    await inventoryPage.header.openCart();
    await expect(cartPage.itemNames).toHaveText([PRODUCT]);
    await cartPage.continueShopping();

    await expect(card.removeButton).toBeVisible();
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
    await expect(inventoryPage.removeButtons).toHaveCount(1);
    await expect(inventoryPage.addButtons).toHaveCount(5);
  });
});
