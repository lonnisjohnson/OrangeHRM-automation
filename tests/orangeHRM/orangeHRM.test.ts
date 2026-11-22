import { test, expect } from "../../fixture/customFixture";
import testData from "../../testData/orangeHRM/orangeHRM.json";
import { getfromDate, gettoDate, formatDate } from "../../util/dateutil";

test.describe("OrangeHRM e2e tests", () => {
  test("Verify the admin can add a new employee,add entitlements and the new employee can review it", async ({
    page,
    loginPage,
    addEmployee,
    addLeave,
    myLeave,
    applyLeave,
    leaveList,
    myleaveList
  }) => {
    const email: string = testData.employee.username.replace(
      "@",
      `${Date.now().toString().slice(9, 13)}@`,
    );
    const employeeId: string = `${testData.employee.employeeId}${Date.now().toString().slice(9, 13)}`;
    const firstName: string = `${testData.employee.firstName}${Date.now().toString().slice(9, 13)}`;
    const middleName: string = `${testData.employee.middleName}${Date.now().toString().slice(9, 13)}`;
    const lastName: string = `${testData.employee.lastName}${Date.now().toString().slice(9, 13)}`;
    const fromDate = getfromDate();
    const fromValue = formatDate(fromDate);
    const toDate = gettoDate(fromDate);
    const toValue = formatDate(toDate);

    await test.step("Login to the application as admin", async () => {
      await page.goto(
        "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
      );
      await loginPage.login(
        process.env.HRM_USERNAME!,
        process.env.HRM_PASSWORD!,
      );
      await expect(
        page.getByRole("heading", { name: "Dashboard" }),
        "The dashboard text should be visible",
      ).toBeVisible();
    });

    await test.step("Navigate to the PIM module and create a new employee", async () => {
      await page.getByRole("link", { name: "PIM" }).click();
      await page.getByRole("button", { name: " Add " }).click();
      await addEmployee.fillemployeedetails(
        firstName,
        middleName,
        lastName,
        employeeId,
        email,
        testData.employee.password,
        testData.employee.confirmPassword,
      );
      await expect(
        page.getByText("Successfully Saved"),
        "The success message should be displayed",
      ).toBeVisible();
      await expect(
        page.getByPlaceholder("First Name"),
        "The entered first name should match",
      ).toHaveValue(firstName);
      await expect(
        page.locator(
          "//label[text()='Employee Id']//parent::div/following-sibling::div/input",
        ),
        "The entered Id should match",
      ).toHaveValue(employeeId);
    });

    await test.step(" Navigate to leave then Entitlement click add entitlements and fill the add leave entitlement form", async () => {
      await page.getByRole("link", { name: "Leave" }).click();
      await page.getByText("Entitlements").click();
      await page.getByText("Add Entitlements").click();
      await page.getByText("Individual Employee").click();
      await addLeave.fillleaveform(
        firstName,
        testData.leave.leaveType,
        testData.leave.leavePeriod,
        testData.leave.leaveEntitlement,
      );
      await expect(
        page.getByText("Updating Entitlement"),
        "Confirmation dialog box should appear",
      ).toBeVisible();
      await page.getByRole("button", { name: "Confirm" }).click();
      await expect(
        page.getByText("Successfully Saved"),
        "The success message should be displayed",
      ).toBeVisible();
    });

    await test.step("Logout from admin session and login with the newly created employee", async () => {
      await page.locator("//span[@class='oxd-userdropdown-tab']").click();
      await page.getByText("Logout").click();
      await expect(page.getByRole("heading", { name: "Login" })).toBeVisible();
      await loginPage.login(email, testData.employee.password);
      const user: string = await page
        .locator("//span[@class='oxd-userdropdown-tab']/p")
        .innerHTML();
      expect(user.replace(/\s/g, "")).toBe(firstName + lastName);
    });

    await test.step("Navigate to leave, entitlements click my entitlements and search for the entered entitlement", async () => {
      await page.getByRole("link", { name: "Leave" }).click();
      await page.getByText("Entitlements").click();
      await page.getByText("My Entitlements").click();
      await myLeave.searchEntitlement(testData.leave.leaveType,testData.leave.leavePeriod);
      await expect(
        page.getByRole("row", { name: testData.leave.leaveType }),
        "The entered leave type should be displayed",
      ).toBeVisible();
      await expect(
        page.getByRole("row", {
          name: String(testData.leave.leaveEntitlement),
        }),
        "The entered entitlement should be displayed",
      ).toBeVisible();
    });

    await test.step("Apply for leave with dynamic date", async () => {
      await page.getByRole("link", { name: "Leave", exact: true }).click();
      await page.getByText("Apply").click();
      await applyLeave.fillleaveform(
        testData.leave.leaveType,
        fromValue,
        toDate,
        testData.leave.partialDays,
        testData.leave.duration,
        employeeId,
      );
      await expect(
        page.getByText("Successfully Saved"),
        "The success message should be displayed",
      ).toBeVisible();
    });

    await test.step("Navigate to my leave and check the status is pending", async () => {
      await page.getByText("My Leave").click();
      await expect(
        page.getByRole("row", { name: "Pending Approval" }),
      ).toBeVisible();
    });

    await test.step("Logout and login as admin and approve the leave request", async () => {
      await page.locator("//span[@class='oxd-userdropdown-tab']").click();
      await page.getByText("Logout").click();
      await loginPage.login(
        process.env.HRM_USERNAME!,
        process.env.HRM_PASSWORD!,
      );
      await page.getByRole("link", { name: "Leave" }).click();
      await page.getByRole("link", { name: "Leave List" }).click();
      await leaveList.fillleaveList(fromValue, toValue, firstName);
      await page.getByRole('button',{name:'Approve'}).click();
      await expect(
        page.getByText("Successfully Updated"),
        "The success message should be displayed",
      ).toBeVisible();
    });

    await test.step("Logout from admin session and login as employee and validate the leave request", async () => {
      await page.locator("//span[@class='oxd-userdropdown-tab']").click();
      await page.getByText("Logout").click();
      await loginPage.login(email, testData.employee.password);
      await page.getByRole("link", { name: "Leave" }).click();
      await myleaveList.findleaveRecord(fromValue,toValue);
      await expect(page.getByRole('cell',{name:`${fromValue} to ${toValue}`,exact:true})).toBeVisible()
      await expect(page.getByRole("cell", { name: "Scheduled" })).toBeVisible();
    });
  });
});
