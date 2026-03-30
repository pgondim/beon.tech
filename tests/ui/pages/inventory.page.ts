import { type Locator, type Page } from '@playwright/test';
import '../helpers/dt-locator';

export interface InventoryItemInfo {
  name: string;
  price: string;
}

export class InventoryPage {
  readonly items: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(private readonly page: Page) {
    this.items = page.dtLocator('inventory-list').dtLocator('inventory-item');
    this.cartBadge = page.dtLocator('shopping-cart-badge');
    this.cartLink = page.dtLocator('shopping-cart-link');
  }

  async addItemsToCart(count: number): Promise<InventoryItemInfo[]> {
    const added: InventoryItemInfo[] = [];

    for (let i = 0; i < count; i++) {
      const item = this.items.nth(i);
      const name = await item.dtLocator('inventory-item-name').innerText();
      const price = await item.dtLocator('inventory-item-price').innerText();
      await item.locator('button[data-test^="add-to-cart-"]').click();
      added.push({ name, price });
    }

    return added;
  }

  async goToCart() {
    await this.cartLink.click();
  }
}
