import { BasePage } from "../../../BasePage";
import {Page} from "@playwright/test";
import { PageGenerator } from "../../../PageGenerator";
import { LoginPageUI } from "../../../PageUI/LoginPageUI/LoginPageUI/LoginPageUI";
import { HomePageObject } from "../../HomePageObject";


export class LoginPageObject extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    async clickToLoginWithEmailAndPassWord(): Promise<void>{
        await this.clickToElement(LoginPageUI.BACK_TO_LOGIN_WITH_EMAIL_AND_PASSWORD_LINK);
    }

    async inputValidEmail(email : string): Promise<void>{
        await this.sendKeyToElement(LoginPageUI.EMAIL_TEXTBOX,email)
    }

    async inputValidPassword(password : string): Promise<void> {
        await this.sendKeyToElement(LoginPageUI.PASSWORD_TEXTBOX, password)
    }

    async clickToSignInButton(): Promise<HomePageObject>{
        await this.clickToElement(LoginPageUI.SIGN_IN_BUTTON)
        return PageGenerator.getHomePage(this.page)
    }

}