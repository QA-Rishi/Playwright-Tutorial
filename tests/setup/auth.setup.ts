import { test as setup, expect } from "@playwright/test";
import { AuthManager } from "../../utils/auth/authManager";

const authFile = "./auth/user.json";

setup("authenticate as standard user", async ({ page }) => {
  console.log("🚀 Starting authentication setup...");

  const authManager = new AuthManager(page);

  // Navigate to login page
  await page.goto(process.env.BASE_URL || "https://www.saucedemo.com");

  // Perform login
  await authManager.loginWithCredentials(
    process.env.USERNAME!,
    process.env.PASSWORD!
  );

  // Verify successful login
  await expect(page).toHaveURL(/inventory/);
  await expect(page.locator(".title")).toHaveText("Products");

  // Save authentication state
  await page.context().storageState({ path: authFile });

  console.log(`💾 Authentication state saved to: ${authFile}`);
});
