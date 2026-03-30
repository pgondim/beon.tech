import { type Locator, type Page } from '@playwright/test';
import '../helpers/dt-locator';

export class CheckoutOverviewPage {
  readonly itemNames: Locator;
  readonly finishButton: Locator;

  constructor(private readonly page: Page) {
    this.itemNames = page.dtLocator('inventory-item-name');
    this.finishButton = page.dtLocator('finish');
  }

  itemByName(name: string): Locator {
    return this.page.dtLocator('inventory-item-name', { hasText: name });
  }

  async finish() {
    await this.finishButton.click();
  }
}
