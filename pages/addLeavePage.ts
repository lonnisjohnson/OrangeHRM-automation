import { Page } from "@playwright/test";

export default class AddLeavePage{
    page:Page
    constructor(page:Page){
        this.page=page
    }/**
     * Fills the add leave entitlement form
     * @param employeeName employee's name
     * @param leaveType employee's leave type
     * @param leavePeriod employee's leave period
     * @param entitlement employee's entitlement
     */
    async fillleaveform(employeeName:string,leaveType:string,leavePeriod:string,entitlement:number){
        await this.page.getByPlaceholder("Type for hints...").fill(employeeName);
        await this.page.getByText(employeeName).click()
        await this.page.locator("//label[text()='Leave Type']/parent::div/following-sibling::div/div/div/div/following-sibling::div").click();
        await this.page.getByText(leaveType,{exact:true}).click()
        await this.page.locator("//label[text()='Leave Period']/parent::div/following-sibling::div/div/div/div/following-sibling::div").click();
        await this.page.getByRole('listbox').getByText(leavePeriod,{exact:true}).click();
        // await this.page.locator("//span[text()='2026-01-01 - 2026-31-12']").click();
        await this.page.locator("//div[@class='oxd-input-group__label-wrapper'][contains(.,'Entitlement')]/following-sibling::div/input")
        .fill(String(entitlement))
        await this.page.getByRole("button", { name: " Save " }).click();
    }

}