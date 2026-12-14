import {BasePage} from './BasePage'

export class DashboardPage extends BasePage{

     /**
    * @param {import('@playwright/test').Page} page
    */

     constructor(page){
        super(page)
        this.page=page;
        this.menuIcon= page.getByAltText("menu");
        this.signOutButton= page.getByText("Sign out")
     }

     async clickOnMenu()
     {
        //await this.menuIcon.click();
        await this.click(this.menuIcon)
     }

     async clickOnSignOut()
     {
        //await this.signOutButton.click();
        await this.click(this.signOutButton)
     }
}