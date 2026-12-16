import { type Page, type Locator } from '@playwright/test';

export class CartPage {
  readonly items: Locator;
  readonly itemNames: Locator;
  private readonly checkoutButton: Locator;
  private readonly continueButton: Locator;

  constructor(private readonly page: Page) {
    this.items = page.getByTestId('inventory-item');
    this.itemNames = this.items.getByTestId('inventory-item-name');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    this.continueButton = page.getByRole('button', { name: 'Continue Shopping' });
  }

  async open(): Promise<void> { await this.page.goto('/cart.html'); }

  async checkout(): Promise<void> { await this.checkoutButton.click(); }

  async continueShopping(): Promise<void> { await this.continueButton.click(); }
}
