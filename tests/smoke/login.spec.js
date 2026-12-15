
import {test, expect} from './../../fixture/fixture.js'
import myuser from '../../testdata/user.json'



test('login to application', async({page,loginPage,dashboardPage})=> {

     /**
    * @param {import('@playwright/test').Page} page
    */

    await page.goto('/login');
    console.log(`Test data used to login is ${myuser.username} and ${myuser.password}`)

    await loginPage.loginToApp(myuser.username,myuser.password);
  
    
   await dashboardPage.clickOnMenu();
    //await dashboardPage.clickOnSignOut();
    await dashboardPage.signOutButton.click();
     console.log("end of test");

    //using method of signout line 19 and using locator and then click method line 20 , both approach works
   

})
