import {BasePage} from "../BasePage";
import {Page} from "@playwright/test";
import {HomePageUI} from "../PageUI/HomePageUI";
import {PageGenerator} from "../PageGenerator";
import { LoginPageObject } from "./LoginPageObject/LoginPageObject/LoginPageObject";


export class HomePageObject extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    async openHomePage(): Promise<void> {
        await this.navigateTo('https://testing.qa.prod.self-point.com/?domain=eliy.sites.self-point.com');

    }

    async clickToAcceptAllCookies(): Promise<void> {
        await this.clickToElement(HomePageUI.ACCEPT_ALL_COOKIES_BUTTON);
    }

    async clickToLoginLink(): Promise<LoginPageObject> {
        await this.clickToElement(HomePageUI.LOGIN_LINK);
        return PageGenerator.getLoginPage(this.page);
    }
}