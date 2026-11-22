import { Page } from "@playwright/test";

export default class MyLeavePage{
    page:Page
    constructor(page:Page){
        this.page=page
    }
    /**
     * Search for the employee's entitlement
     * @param leaveType employee's leave type
     * @param leavePeriod employee's leave period
     */
    async searchEntitlement(leaveType:string,leavePeriod:string){
        await this.page.locator("//label[text()='Leave Type']/parent::div/following-sibling::div/div/div/div/following-sibling::div").click();
        await this.page.getByRole('listbox').getByText(leaveType,{exact:true}).click();
        await this.page.locator("//label[text()='Leave Period']/parent::div/following-sibling::div/div/div/div/following-sibling::div").click();
        await this.page.getByRole('listbox').getByText(leavePeriod,{exact:true}).click();
        await this.page.getByRole("button", { name: " Search " }).click();
    }

}