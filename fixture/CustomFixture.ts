import {Page, test as base} from "@playwright/test";
import {PageGenerator} from "../POM/PageGenerator";
import {HomePageObject} from "../POM/PageObject/HomePageObject";
import { LoginPageObject } from "../POM/PageObject/LoginPageObject/LoginPageObject/LoginPageObject";

export const testExtend = base.extend<{homePage : HomePageObject}>({
    homePage: async ({ page }, use) => {
        const homePage = PageGenerator.getHomePage(page);
        await homePage.openHomePage();
        await homePage.clickToAcceptAllCookies();
        const loginPage = await homePage.clickToLoginLink();
        await loginPage.clickToLoginWithEmailAndPassWord();
        await loginPage.inputValidEmail("qa-vn-ecom-04@stor.ai");
        await loginPage.inputValidPassword("Abcd1234");
        

        
        console.log('Open home page');

        await use(homePage);

        console.log('close browser');
         await page.close()
    }
});

