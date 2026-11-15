import { Page } from "@playwright/test";

export default class ApplyLeavePage{
    page:Page

    constructor(page:Page){
        this.page=page
    }
    
    async fillleaveform(leaveType:string,fromDate:string,toDate:string,partialDays:string,duration:string,comments:string){
        await this.page.locator("//label[text()='Leave Type']/parent::div/following-sibling::div/div/div/div/following-sibling::div").click();
        await this.page.getByText(leaveType,{exact:true}).click();
        await this.page.locator("//label[text()='From Date']/parent::div/following-sibling::div/div/div/input").fill(fromDate);
        await this.page.locator("//label[text()='To Date']/parent::div/following-sibling::div/div/div/input").clear();
        // await this.page.locator("//label[text()='To Date']/parent::div/following-sibling::div/div/div/input").fill(toDate);
        await this.page.locator("//label[text()='To Date']/parent::div/following-sibling::div/div/div/i").click()
        await this.page.getByText(toDate).click();
        await this.page.locator("//label[text()='Partial Days']/parent::div/following-sibling::div/div/div/div/following-sibling::div").click()
        await this.page.getByText(partialDays).click()
        await this.page.locator("//label[text()='Duration']/parent::div/following-sibling::div/div/div/div/following-sibling::div").click()
        await this.page.getByText(duration).click();        
        await this.page.locator("//textarea").fill(comments);
        await this.page.getByRole('button',{name:'Apply'}).click();
    }
}