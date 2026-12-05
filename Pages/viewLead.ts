import { CreateLeadPage } from "./createLead";
import {expect} from "@playwright/test"

export class ViewLeadPage extends CreateLeadPage{

    async verifyLead(){
        let companyName=await this.page.locator('#viewLead_companyName_sp').innerText()
        console.log(companyName)

        //expect(companyName).toBe('Amazon')
        //await expect(this.page.locator('#viewLead_companyName_sp')).toHaveText('Amazon')

        let firstName=await this.page.locator('#viewLead_firstName_sp').innerText()
        console.log(firstName)

        expect(firstName).toBe('Vishnu')
        await expect(this.page.locator('#viewLead_firstName_sp')).toHaveText('Vishnu')

        let lastName=await this.page.locator('[id="viewLead_lastName_sp"]').innerText()
        console.log(lastName)

        expect(lastName).toBe('Bhat')
        await expect(this.page.locator('[id="viewLead_lastName_sp"]')).toHaveText('Bhat')

    }

}