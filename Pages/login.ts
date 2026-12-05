
import { Browser, chromium, Page } from "@playwright/test"

export class LoginPage{

    page:Page
    
    constructor(temppage:Page){
        this.page=temppage
        
    }

    async loadUrl(url:string){
        await this.page.goto(url)

    }

    async loginCredentials(username:string, password:string){
        await this.page.locator("[id='username']").fill(username)
        await this.page.locator("[id='password']").fill(password)
        
    }

    async clickonLogin(){
        await this.page.locator('.decorativeSubmit').click()

    }

    async closeBrowser(){
        await this.page.close()
       
    }

}

// //browser Instance
// async function doLogin(){

//     let browser=await chromium.launch({headless:false})
//     let context= await browser.newContext()
//     let page= await context.newPage()

//     let lp=new LoginPage(page)
//     await lp.loadUrl("https://leaftaps.com/opentaps/control/main")
//     await lp.loginCredentials("democsr2","crmsfa")
//     await lp.clickonLogin()
//     await lp.closeBrowser()

// }

// doLogin()