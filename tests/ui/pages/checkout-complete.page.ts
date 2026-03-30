import { type Locator, type Page } from '@playwright/test';
import '../helpers/dt-locator';

export class CheckoutCompletePage {
  readonly completeHeader: Locator;

  constructor(private readonly page: Page) {
    this.completeHeader = page.dtLocator('complete-header');
  }
}
