import { test, expect } from "@playwright/test";
import { AuthManager } from "../../utils/auth/authManager";

test.describe("Authenticated Shopping Tests", () => {
  let authManager;

  test.beforeEach(async ({ page }) => {
    authManager = new AuthManager(page);
    console.log("🎬 Starting new test scenario");
  });

  test("should access inventory page when logged in", async ({ page }) => {
    // User is already authenticated via storageState!
    await page.goto(process.env.BASE_URL + "/inventory.html");

    // Verify we're on the inventory page
    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator(".title")).toHaveText("Products");

    // Verify all 6 products are displayed
    await expect(page.locator(".inventory_item")).toHaveCount(6);

    console.log("✅ Successfully accessed inventory with saved authentication");
  });

  test("should add single product to cart", async ({ page }) => {
    await page.goto(process.env.BASE_URL + "/inventory.html");

    // Add Sauce Labs Backpack to cart
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');

    // Verify cart badge shows 1 item
    await expect(page.locator(".shopping_cart_badge")).toHaveText("1");

    // Verify button text changed to "Remove"
    await expect(
      page.locator('[data-test="remove-sauce-labs-backpack"]')
    ).toBeVisible();

    console.log("✅ Successfully added product to cart");
  });

  test("should add multiple products to cart", async ({ page }) => {
    await page.goto(process.env.BASE_URL + "/inventory.html");

    // Add multiple products
    const products = [
      "add-to-cart-sauce-labs-backpack",
      "add-to-cart-sauce-labs-bike-light",
      "add-to-cart-sauce-labs-bolt-t-shirt",
    ];

    for (const product of products) {
      await page.click(`[data-test="${product}"]`);
    }

    // Verify cart badge shows correct count
    await expect(page.locator(".shopping_cart_badge")).toHaveText("3");

    console.log("✅ Successfully added multiple products to cart");
  });

  test("should complete full purchase workflow", async ({ page }) => {
    await page.goto(process.env.BASE_URL + "/inventory.html");

    // Step 1: Add product to cart
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await expect(page.locator(".shopping_cart_badge")).toHaveText("1");

    // Step 2: Go to cart
    await page.click(".shopping_cart_link");
    await expect(page).toHaveURL(/cart/);

    // Step 3: Proceed to checkout
    await page.click('[data-test="checkout"]');
    await expect(page).toHaveURL(/checkout-step-one/);

    // Step 4: Fill checkout information
    await page.fill('[data-test="firstName"]', "John");
    await page.fill('[data-test="lastName"]', "Doe");
    await page.fill('[data-test="postalCode"]', "12345");
    await page.click('[data-test="continue"]');

    // Step 5: Verify checkout overview
    await expect(page).toHaveURL(/checkout-step-two/);
    await expect(page.locator(".summary_info")).toBeVisible();

    // Step 6: Complete purchase
    await page.click('[data-test="finish"]');

    // Step 7: Verify success
    await expect(page).toHaveURL(/checkout-complete/);
    await expect(page.locator(".complete-header")).toHaveText(
      "Thank you for your order!"
    );

    console.log("✅ Successfully completed full purchase workflow");
  });

  test("should handle logout properly", async ({ page }) => {
    await page.goto(process.env.BASE_URL + "/inventory.html");

    // Verify we start logged in
    await expect(page.locator(".inventory_list")).toBeVisible();

    // Perform logout
    await authManager.logout();

    // Verify redirect to login page
    await expect(page).toHaveURL(process.env.BASE_URL + "/");
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();

    console.log("✅ Successfully logged out");
  });
});
