import { Page } from "@playwright/test";
import { CommonPage } from "./CommonPage";

export class HomePage extends CommonPage {
    static getTopBarNavigation(page: Page) {
        throw new Error("Method not implemented.");
    }

    constructor(page: Page) {
        super(page);
    }
}