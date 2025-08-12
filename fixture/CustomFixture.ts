import {Page, test as base} from "@playwright/test";

export const test = base.extend<{customFixture : Page}>({
    // Ví dụ: tạo fixture cho login
    customFixture: async ({ page }, use) => {

    }
});