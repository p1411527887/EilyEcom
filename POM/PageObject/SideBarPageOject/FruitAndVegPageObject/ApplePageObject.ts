import { Page } from "@playwright/test";
import { BasePage } from "../../../BasePage";
import { promises } from "dns";

export class ApplePageObject extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    async hoverToAppleBagsGala() : Promises <void>{

    }

}