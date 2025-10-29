import { Page } from "@playwright/test";
import { BasePage } from "../../common/base.page";
import { CONFERENCE_ROOM, CONFERENCE_ROOM_H1 } from "../../locators/conference/conferenceRoom.locator";
import { Onboarding } from "../../locators/dashboard/dashboard.locator";

export class ConfenrenceRoom extends BasePage{
    constructor(page:Page){
        super(page)
    }


    async gotoConferenceRoom()
    { 
        await this.click(Onboarding.CONFERENCE_AREA);
        await this.click(CONFERENCE_ROOM);
        await this.waitForVisible(CONFERENCE_ROOM_H1); 
    }

    async fillConferenceInfor(startDateTime: string, duration: string, passSelection: string){

    }

    

    
}