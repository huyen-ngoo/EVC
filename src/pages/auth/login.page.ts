import { expect, Page } from "@playwright/test";
import { BasePage } from "../../common/base.page";
import { Login, LOGINPAGE_URL } from "../../locators/auth/login.locator";
import { BASE_URL } from "../../common/constants";
import * as DashboardLocator from "../../locators/dashboard/dashboard.locator";

export class LoginPage extends BasePage{
    constructor(page: Page){
        super(page);
    }

    async gotoLoginPage(){
        await this.page.goto(`${BASE_URL}${LOGINPAGE_URL}`);   
    }
    async loginWith(username:string, password:string){
        await this.enterInput(Login.EMAIL_INPUT, username);
        await this.enterInput(Login.PASSWORD_INPUT, password);
        await this.click(Login.SIGN_IN_BTN);
    }
    
    async verifyLoginSuccessful(){
        await this.expectUrlContains(`${BASE_URL}${DashboardLocator.Onboarding.URL_ONBOARDING}`);
    }
    
    

}