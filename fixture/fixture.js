import {test as xyz} from '@playwright/test'
import {LoginPage} from '../pages/LoginPage'
import {DashboardPage} from '../pages/DashboardPage'

export const test=xyz.extend({
     /**
    * @param {import('@playwright/test').Page} page
    */
    loginPage:async({page},use) =>{
        const loginPage = new LoginPage(page);
        console.log("inside pqr fixture");
        await use(loginPage)

    },

    dashboardPage:async ({page},use)=>{
        const dashboardPage=new DashboardPage(page);
        console.log("inside dashboard fixture");
        await use(dashboardPage);

    }
//here when we say loginPage: at line 9 then this name is supposed to be used inside {} of a test
//and not the name used inside use() at line 12. as both the names we keeping same so no issues here

});
export {expect} from '@playwright/test';