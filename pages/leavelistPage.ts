import { Locator, Page } from "@playwright/test";

export default class LeaveListPage{
    page:Page
    fromDate:Locator
    toDate:Locator
    employeeName:Locator
    searchButton:Locator

    constructor(page:Page){
        this.page=page
        this.fromDate = page.locator("//label[text()='From Date']/parent::div/following-sibling::div/div/div/input");
        this.toDate = page.locator("//label[text()='To Date']/parent::div/following-sibling::div/div/div/input");
        this.employeeName = page.getByPlaceholder("Type for hints...");
        this.searchButton = page.getByRole('button',{name:'Search'});
    }

    async fillleaveList(fromDate:string,toDate:string,employeeName:string){
        await this.fromDate.clear();
        await this.fromDate.fill(fromDate);
        await this.toDate.clear();
        await this.toDate.fill(toDate);
        await this.employeeName.fill(employeeName);
        await this.page.getByRole('listbox').getByText(employeeName).click();
        await this.searchButton.click();
    };
};