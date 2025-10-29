import { Page, Locator, expect } from "@playwright/test";
import { BASE_URL, TIMEOUT } from "./constants";


export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(path: string) {
    await this.page.goto(path);
  }

  async click(locator: Locator | string) {
    if (typeof locator === "string") {
      await this.page.locator(locator).click({ timeout: TIMEOUT.MEDIUM });
    } else {
      await locator.click({ timeout: TIMEOUT.MEDIUM });
    }
  }

  async enterInput(locator: Locator | string, text: string) {
    if (typeof locator === "string") {
      await this.page.locator(locator).fill(text, {timeout: TIMEOUT.MEDIUM});
    } else {
      await locator.fill(text, {timeout: TIMEOUT.MEDIUM});
    }
  }

  async waitForVisible(locator: Locator | string) {
    if (typeof locator === "string") {
      await this.page.locator(locator).waitFor({ state: "visible", timeout: TIMEOUT.MEDIUM });
    } else {
      await locator.waitFor({ state: "visible", timeout: TIMEOUT.MEDIUM });
    }
  }

  async getText(locator: Locator | string): Promise<string> {
    if (typeof locator === "string") {
      return await this.page.locator(locator).innerText({ timeout: TIMEOUT.MEDIUM });
    }
    return await locator.innerText({ timeout: TIMEOUT.MEDIUM });
  }

  async takeScreenshot(path: string) {
    await this.page.screenshot({ path, fullPage: true});
  }

  async expectUrlContains(path: string) {
    await expect(this.page).toHaveURL(path, { timeout: TIMEOUT.MEDIUM });
  }

  async generateTitle(title:string){
    return `${title} ${Math.random().toString().slice(2,7)}`;
  }

  async fillDateOrDateTime(selector:string, value:string){
    const input= this.page.locator(selector);
    const type= await input.getAttribute("type");

    await input.click();

    if (type==="datetime-local") {
      const [datePart, timePart] = value.split(" ");
      await input.type(datePart + " ");
      if (timePart) {
        await input.press("Tab");
        await input.type(timePart);
      }
    } 
    else if (type === "date") {
      await input.type(value);
    } 
    else {
      throw new Error(`Unsupported input type: ${type}`);
    }
  }
}
