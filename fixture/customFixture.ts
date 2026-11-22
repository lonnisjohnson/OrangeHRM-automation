import { test as base, expect } from "@playwright/test";
import loginPage from "../pages/loginPage";
import AddEmployeePage from "../pages/addemployeePage";
import AddLeavePage from "../pages/addLeavePage";
import MyLeavePage from "../pages/myleavePage";
import ApplyLeavePage from "../pages/applyleavePage";
import LeaveListPage from "../pages/leavelistPage";
import MyLeaveListPage from "../pages/myleavelistPage";

type MyFixtures = {
  loginPage: loginPage;
  addEmployee: AddEmployeePage;
  addLeave: AddLeavePage;
  myLeave:MyLeavePage;
  applyLeave:ApplyLeavePage;
  leaveList:LeaveListPage;
  myleaveList:MyLeaveListPage;
};

export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    const login = new loginPage(page);
    await use(login);
  },
  addEmployee: async ({ page }, use) => {
    const addEmployee = new AddEmployeePage(page);
    await use(addEmployee);
  },
  addLeave: async ({ page }, use) => {
    const addLeave = new AddLeavePage(page);
    await use(addLeave);
  },
  myLeave: async ({ page }, use) => {
    const myLeave = new MyLeavePage(page);
    await use(myLeave);
  },
  applyLeave: async ({ page }, use) => {
    const applyLeave = new ApplyLeavePage(page);
    await use(applyLeave);
  },
  leaveList: async ({ page }, use) => {
    const leaveList = new LeaveListPage(page);
    await use(leaveList);
  },
  myleaveList: async ({ page }, use) => {
    const myleaveList = new MyLeaveListPage(page);
    await use(myleaveList);
  },
});

export { expect };
