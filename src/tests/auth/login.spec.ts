import { test } from "@playwright/test";
import { allure } from "allure-playwright";
import { LoginPage } from "../../pages/auth/login.page";
import { LOGIN } from "../../common/constants";

test.describe("Login feature", () => {
    test("Login", async({page}) => {
        const loginPage= new LoginPage(page);
        await loginPage.gotoLoginPage();
        await loginPage.login(LOGIN.USERNAME, LOGIN.PASSWORD);
        await loginPage.verifyLoginSuccessful();
  });
});