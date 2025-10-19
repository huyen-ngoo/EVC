export const LOGINPAGE_URL="/login"
export const Login ={
    EMAIL_LABEL: "//label[normalize-space()='Email']",
    EMAIL_INPUT: "//input[@type='text' and @autocomplete='email']",
    PASSWORD_LABEL: "//label[normalize-space()='Password']",
    PASSWORD_INPUT: "//input[@type='password' and @autocomplete='current-password']",
    FORGOT_PWD: "//button[@type='button' and normalize-space()='Forgot your password?']",
    SHOW_PASSWORD_CBX: "//input[@type='checkbox']",
    SIGN_IN_BTN: "//button[normalize-space()='Sign In']",
    SIGN_IN_SSO: "//a[normalize-space()='Sign in with SSO']",
    SIGN_UP_BTN: '//button[normalize-space(text())="Don\'t have an account?"]',
    SIGN_UP: '//button[normalize-space(text())="Don\'t have an account?"]'
}
export const forgotPassword={
    EMAIL_INPUT: "//input[@type='text' and @placeholder='john.doe@example.com']",
    SEND_BTN: '//button[normalize-space(text())="Send Instructions"]',
    GO_BACK_BTN: "//button[normalize-space()='Go Back']"
}
export const SignInSSO={
    COMPANY_DOMAIN:"//input[@type='text']",
    COTINUE_BTN: "//input[@type='submit']"
}

export const Sign_in={
    FIRST_NAME:"//input[@type='text' and @autocomplete='given-name']",
    LAST_NAME:"//input[@type='text' and @autocomplete='family-name']",
    PASSWORD: "(//input[@type='password'])[1]",
    CONFIRM_PWD: "(//input[@type='password'])[2]",
    SHOW_PWD_CBX: "(//input[@type='checkbox'])[1]",
    SELECT_REASON: "//input[@type='text' and @placeholder='Please select']",
    SELECT_HOSTING:"//ul[@role='listbox']//li[contains(., 'Hosting International Conferences or Events')]",
    SELECT_ONLINE_MEETING: "//ul[@role='listbox']//li[contains(., 'Online Meetings and Collaboration')]",
    SELECT_LIVE_BROADCAST:"//ul[@role='listbox']//li[contains(., 'Live Broadcasts and Streaming')]",
    SELECT_TECHNOLOGY:"//ul[@role='listbox']//li[contains(., 'Technology Evaluation and Testing')]",

    AGREE_CBX:"(//input[@type='checkbox'])[2]",
    SIGN_UP_BTN: "//button[@type='submit' and normalize-space(.)='Sign Up']",
    HAVE_ACCOUNT_BTN: "//button[@type='button' and normalize-space(.)='Already have an account?']"
}