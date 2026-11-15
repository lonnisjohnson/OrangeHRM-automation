import { Page } from "@playwright/test";
export default class LoginPage {
  page: Page;
  constructor(page: Page) {
    this.page = page;
  }
  /**
   * Login to the application with the provided username and password.
   * @param username user's username
   * @param password user's password
   */
  async login(username: string, password: string) {
    await this.page.getByPlaceholder('Username').fill(username);
    await this.page.getByPlaceholder('Password').fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
  }
}
