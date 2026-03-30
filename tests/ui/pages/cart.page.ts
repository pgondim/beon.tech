import { type Locator, type Page } from '@playwright/test';
import '../helpers/dt-locator';

export class CartPage {
  readonly items: Locator;
  readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.items = page.dtLocator('cart-list').dtLocator('inventory-item');
    this.checkoutButton = page.dtLocator('checkout');
  }

  itemName(index: number): Locator {
    return this.items.nth(index).dtLocator('inventory-item-name');
  }

  itemPrice(index: number): Locator {
    return this.items.nth(index).dtLocator('inventory-item-price');
  }

  itemQuantity(index: number): Locator {
    return this.items.nth(index).dtLocator('item-quantity');
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}
