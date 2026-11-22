import { Locator, Page } from "@playwright/test";

export default class MyLeaveListPage{
    fromDate:Locator
    toDate:Locator
    SearchButton:Locator

    constructor(page:Page){
        this.fromDate = page.locator("//label[text()='From Date']/parent::div/following-sibling::div/div/div/input");
        this.toDate = page.locator("//label[text()='To Date']/parent::div/following-sibling::div/div/div/input");
        this.SearchButton = page.getByRole('button',{name:'Search'});
    }
    /**
     * 
     * @param fromDate 
     * @param toDate 
     */
    async findleaveRecord(fromDate:string,toDate:string){
        await this.fromDate.clear();
        await this.fromDate.fill(fromDate);
        await this.toDate.clear();
        await this.toDate.fill(toDate);
        await this.SearchButton.click();
    }
}