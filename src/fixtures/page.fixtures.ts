import { test as base, Page } from "@playwright/test";
import { LoginPage } from "../pages/auth/login.page"

dotenv.config({ path: `env/${process.env.ENV || "staging"}.env` });
type MyFixtures={
    loginPage: LoginPage;
}

export const test= base.extend<MyFixtures>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    authenticatedPage: async ({page}, use)=>{
        const email= 
    }


})