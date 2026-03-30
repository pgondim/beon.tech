import { test, expect } from './fixtures/pages';

const INVENTORY_URL = 'https://www.saucedemo.com/inventory.html';
const CART_URL = 'https://www.saucedemo.com/cart.html';
const CHECKOUT_STEP_ONE_URL = 'https://www.saucedemo.com/checkout-step-one.html';
const CHECKOUT_STEP_TWO_URL = 'https://www.saucedemo.com/checkout-step-two.html';
const CHECKOUT_COMPLETE_URL = 'https://www.saucedemo.com/checkout-complete.html';

const VALID_USER = 'standard_user';
const PASSWORD = 'secret_sauce';

const ITEMS_TO_ADD = 2;

test.describe('Sauce Demo - Final E2E Verification', () => {
  test('should login, add 2 items dynamically, validate cart, checkout, and complete purchase', async ({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {
    // 1. Login
    await loginPage.goto();
    await loginPage.login(VALID_USER, PASSWORD);
    await expect(page).toHaveURL(INVENTORY_URL);

    // 2. Inventory — add items and capture info
    const totalAvailable = await inventoryPage.items.count();
    expect(totalAvailable).toBeGreaterThanOrEqual(ITEMS_TO_ADD);

    const addedItems = await inventoryPage.addItemsToCart(ITEMS_TO_ADD);
    await expect(inventoryPage.cartBadge).toHaveText(String(ITEMS_TO_ADD));

    // 3. Cart — validate items
    await inventoryPage.goToCart();
    await expect(page).toHaveURL(CART_URL);
    await expect(cartPage.items).toHaveCount(ITEMS_TO_ADD);

    for (let i = 0; i < ITEMS_TO_ADD; i++) {
      await expect(cartPage.itemName(i)).toHaveText(addedItems[i].name);
      await expect(cartPage.itemPrice(i)).toHaveText(addedItems[i].price);
      await expect(cartPage.itemQuantity(i)).toHaveText('1');
    }

    // 4. Checkout — fill information
    await cartPage.checkout();
    await expect(page).toHaveURL(CHECKOUT_STEP_ONE_URL);

    await checkoutInfoPage.fillAndContinue('John', 'Doe', '12345');
    await expect(page).toHaveURL(CHECKOUT_STEP_TWO_URL);

    // 5. Overview — verify items
    await expect(checkoutOverviewPage.itemNames).toHaveCount(ITEMS_TO_ADD);
    for (const item of addedItems) {
      await expect(checkoutOverviewPage.itemByName(item.name)).toBeVisible();
    }

    // 6. Complete — assert success
    await checkoutOverviewPage.finish();
    await expect(page).toHaveURL(CHECKOUT_COMPLETE_URL);
    await expect(checkoutCompletePage.completeHeader).toHaveText('Thank you for your order!');
  });
});
