
import {test} from "@playwright/test"
import { LoginPage } from "../Pages/login"
import { ViewLeadPage } from "../Pages/viewLead"

test('create Leads using POM', async({page})=>{

    let vlp=new ViewLeadPage(page)
    await vlp.loadUrl("https://leaftaps.com/opentaps/control/main")
    await vlp.loginCredentials("democsr2","crmsfa")
    await vlp.clickonLogin()
    await vlp.clickonCRMSFA()
    await vlp.clickonLeadsButton()
    await vlp.clickonCreateLeadButton()
    await vlp.enterMandatoryFileds()
    await vlp.clickoncreateLeadSubmitBtn()
    await vlp.verifyLead()



    //await vlp.closeBrowser()
})