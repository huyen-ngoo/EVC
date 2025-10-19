export const CHOOSE_LANGUAGE_BTN="//button[.//span[contains(@class,'i-lucide:globe')]]";
export const USER_SETTINGS={
    USER: "//span[.//span[contains(@class, 'iconify i-lucide:user')]]",
    USER_GENERAL:"//div//a[.//span[contains(@class,'i-lucide:settings')]]",
    USER_PLANS:"//div//a[.//span[contains(@class,'i-lucide:circle-fading-arrow-up')]]",
    USER_BILLINGS:"//div//a[.//span[contains(@class,'i-lucide:credit-card')]]",
    USER_SIGNOUT:"//div//a[.//span[contains(@class,'i-lucide:log-out')]]"
}

export const GENERAL={
    FIRSTNAME_INPUT:"//div[label[normalize-space(.)='First Name']]//following::input[1]",
    LASTNAME_INPUT: "//div[label[normalize-space(.)='First Name']]//following::input[2]",
    SUBMIT_BTN: "//button[@type='submit']",
    DELETE_MY_ACC: "//button[normalize-space()='Delete My Account']"
}

export const LOGO="(//a//img[@src='/eventcat.svg'])[1]";