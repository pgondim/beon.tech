import { type Locator, type Page } from '@playwright/test';
import '../helpers/dt-locator';

export class CheckoutInfoPage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;

  constructor(private readonly page: Page) {
    this.firstNameInput = page.dtLocator('firstName');
    this.lastNameInput = page.dtLocator('lastName');
    this.postalCodeInput = page.dtLocator('postalCode');
    this.continueButton = page.dtLocator('continue');
  }

  async fillAndContinue(firstName: string, lastName: string, postalCode: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
    await this.continueButton.click();
  }
}
