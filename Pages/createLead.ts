import { LeadPage } from "./lead"


export class CreateLeadPage extends LeadPage{

    async enterMandatoryFileds(){
        await this.page.locator('#createLeadForm_companyName').fill('Telecom')
        await this.page.locator('#createLeadForm_firstName').fill('Vishnu')
        await this.page.locator('#createLeadForm_lastName').fill('Bhat')
    }

    async clickoncreateLeadSubmitBtn(){
        await this.page.locator("//input[@type='submit']").click()
    }
}