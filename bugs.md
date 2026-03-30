# Exploratory Testing Report — Swag Labs (saucedemo.com)

**Environment:** https://www.saucedemo.com/  
**Browser:** Chrome (latest)  
**Date:** 2026-03-30  
**Tested by:** Pedro Gondim
**User under test:** `problem_user` / `secret_sauce`

---

## Summary

6 defects found during exploratory testing on the main e-commerce flow (login → inventory → cart → checkout). Most issues are tied to the `problem_user` account and affect core purchasing functionality. **3 are blockers** that prevent order completion.

| # | Title | Severity | Area |
|---|-------|----------|------|
| 1 | All product images display the same image | Medium | Inventory |
| 2 | Backtrace API call returns 401 Unauthorized | Low | Monitoring |
| 3 | Product sort/filter does not work | Medium | Inventory |
| 4 | "Remove" button on inventory page is unresponsive after adding item to cart | High | Inventory / Cart |
| 5 | Cart icon missing hover effect | Low | UI / UX |
| 6 | Last Name field on checkout does not accept input | Critical | Checkout |

---

## Bug Details

### BUG-1: All product images display the same image

**Severity:** Medium  
**Page:** `/inventory.html`

**Steps to reproduce:**
1. Navigate to https://www.saucedemo.com/
2. Log in with `problem_user` / `secret_sauce`
3. Observe the product images on the inventory page

**Expected result:** Each product should display its own unique image.  
**Actual result:** All six products display the same image (`sl-404.jpg`). The user cannot visually distinguish between products.

---

### BUG-2: Backtrace API call returns 401 Unauthorized

**Severity:** Low  
**Page:** All pages (network level)

**Steps to reproduce:**
1. Navigate to https://www.saucedemo.com/
2. Log in with any valid user
3. Open DevTools → Network tab
4. Observe outgoing API calls

**Expected result:** All API calls should return successful responses or fail silently without errors.  
**Actual result:** A `POST` request to `https://events.backtrace.io/api/summed-events/submit?universe=UNIVERSE&token=TOKEN` returns `401 Unauthorized`. This indicates the error-tracking integration is misconfigured.

---

### BUG-3: Product sort/filter does not work

**Severity:** Medium  
**Page:** `/inventory.html`

**Steps to reproduce:**
1. Log in with `problem_user` / `secret_sauce`
2. On the inventory page, click the sort dropdown (top-right)
3. Select "Price (low to high)"
4. Observe the product list order

**Expected result:** Products should be reordered by price in ascending order.  
**Actual result:** Product order does not change. The filter/sort dropdown has no effect on the displayed items regardless of the selected option.

---

### BUG-4: "Remove" button on inventory page is unresponsive after adding item to cart

**Severity:** High  
**Page:** `/inventory.html`

**Steps to reproduce:**
1. Log in with `problem_user` / `secret_sauce`
2. Click "Add to cart" on any product (e.g., Sauce Labs Backpack)
3. Confirm the button text changes to "Remove" and the cart badge shows "1"
4. Click the "Remove" button on the same product

**Expected result:** The item should be removed from the cart, the button should revert to "Add to cart", and the cart badge count should decrease.  
**Actual result:** Nothing happens. The "Remove" button is unresponsive. The item remains in the cart. The user is unable to remove items from the cart via the inventory page.

---

### BUG-5: Cart icon missing hover effect

**Severity:** Low  
**Page:** `/inventory.html` (and all pages with the header)

**Steps to reproduce:**
1. Log in with `problem_user` / `secret_sauce`
2. Hover the mouse cursor over the shopping cart icon in the top-right corner

**Expected result:** The cart icon should have a visual hover state (e.g., color change, underline, or cursor pointer) to indicate it is clickable.  
**Actual result:** No hover effect is applied. The icon does not provide any visual feedback on hover, which reduces discoverability and perceived interactivity.

---

### BUG-6: Last Name field on checkout does not accept input

**Severity:** Critical (Blocker)  
**Page:** `/checkout-step-one.html`

**Steps to reproduce:**
1. Log in with `problem_user` / `secret_sauce`
2. Add any product to the cart
3. Navigate to the cart page and click "Checkout"
4. On the checkout information form, fill in "First Name"
5. Click on the "Last Name" field and attempt to type

**Expected result:** The Last Name input field should accept and display the typed text.  
**Actual result:** The Last Name field does not accept input. No text is rendered in the field regardless of what is typed. This blocks the entire checkout flow since the field is required to proceed.

---

## Recommendation

Bugs #4 and #6 are **blockers** for the `problem_user` account — the user cannot remove items from the cart nor complete the checkout flow. These should be prioritized for the next fix cycle. The root cause likely resides in user-specific JS event handlers or conditional logic tied to this user profile.
