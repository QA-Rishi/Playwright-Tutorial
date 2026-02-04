// tests/setup/generate-auth.ts
import { chromium } from "@playwright/test";
import { AuthManager } from "../../utils/auth/authManager";
import dotenv from "dotenv";

dotenv.config();

const authFile = "./auth/user.json";

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const authManager = new AuthManager(page);

  await page.goto(process.env.BASE_URL || "https://www.saucedemo.com");
  await authManager.loginWithCredentials(
    process.env.USERNAME!,
    process.env.PASSWORD!
  );
  await page.waitForURL(/inventory/);

  await page.context().storageState({ path: authFile });
  console.log(`✅ Auth state saved to: ${authFile}`);

  await browser.close();
})();
