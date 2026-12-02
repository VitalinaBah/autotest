import { type Page, type Locator } from '@playwright/test';
import { ProductCard } from '../components/product-card.component';
import { Header } from '../components/header.component';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage {
  readonly header: Header;
  readonly cards: Locator;
  readonly addButtons: Locator;
  readonly removeButtons: Locator;
  private readonly sort: Locator;

  constructor(private readonly page: Page) {
    this.header = new Header(page.getByTestId('primary-header'));
    this.cards = page.getByTestId('inventory-item');
    this.addButtons = this.cards.getByRole('button', { name: 'Add to cart' });
    this.removeButtons = this.cards.getByRole('button', { name: 'Remove' });
    this.sort = page.getByTestId('product-sort-container');
  }

  async open(): Promise<void> { await this.page.goto('/inventory.html'); }

  product(name: string): ProductCard {
    return new ProductCard(this.cards.filter({ hasText: name }));
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sort.selectOption(option);
  }

  async prices(): Promise<number[]> {
    const texts = await this.cards.getByTestId('inventory-item-price').allTextContents();
    return texts.map((t) => Number(t.replace('$', '')));
  }

  async imageSources(): Promise<string[]> {
    const images = await this.cards.locator('img').all();
    return Promise.all(images.map(async (img) => (await img.getAttribute('src')) ?? ''));
  }
}
