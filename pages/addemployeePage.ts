import { Locator, Page } from "@playwright/test";
export default class AddEmployeePage {
  page: Page;
  constructor(page: Page) {
    this.page = page;
  }
  /**
   * Employees are added using this function
   * @param firstName employee's firstname
   * @param middleName employee's middlename
   * @param lastName employee's lastname
   * @param employeeId employee's ID
   * @param username employee's username
   * @param password employee's password
   * @param confirmPassword employee's confirm password
   */
  async fillemployeedetails(
    firstName: string,
    middleName: string,
    lastName: string,
    employeeId: string,
    username: string,
    password: string,
    confirmPassword: string,
  ) {
    await this.page.getByPlaceholder("First Name").fill(firstName);
    await this.page.getByPlaceholder("Middle Name").fill(middleName);
    await this.page.getByPlaceholder("Last Name").fill(lastName);
    await this.page.locator("//label[text()='Employee Id']//parent::div/following-sibling::div/input").fill(employeeId);
    await this.page.locator("//input[@type='checkbox']/following-sibling::span").click();
    await this.page.locator("//label[text()='Username']/parent::div/following-sibling::div/input").fill(username);
    await this.page.getByText("Enabled").click();
    await this.page.locator("//label[text()='Password']/parent::div/following-sibling::div/input").fill(password);
    await this.page.locator("//label[text()='Confirm Password']/parent::div/following-sibling::div/input").fill(confirmPassword);
    await this.page.getByRole("button", { name: "Save" }).click();
  }
}