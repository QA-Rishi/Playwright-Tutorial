import { Page } from '@playwright/test';

export class AuthManager {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Login with username and password
   * @param username - User's username
   * @param password - User's password
   */
  async loginWithCredentials(username: string, password: string): Promise<void> {
    console.log(`🔐 Logging in user: ${username}`);
    
    await this.page.fill('[data-test="username"]', username);
    await this.page.fill('[data-test="password"]', password);
    await this.page.click('[data-test="login-button"]');

    await this.page.waitForLoadState('networkidle');
    console.log('✅ Login successful');
  }

  /**
   * Check if user is currently logged in
   * @returns True if logged in
   */
  async isLoggedIn(): Promise<boolean> {
    try {
      await this.page.locator('.inventory_list').waitFor({ timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Logout current user
   */
  async logout(): Promise<void> {
    console.log('🚪 Logging out user...');
    
    await this.page.click('#react-burger-menu-btn');
    await this.page.click('#logout_sidebar_link');
    await this.page.waitForURL('**/');

    console.log('✅ Logout successful');
  }

  /**
   * Clear all session data
   */
  async clearSession(): Promise<void> {
    await this.page.context().clearCookies();
    await this.page.context().clearPermissions();
    await this.page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });
  }
}