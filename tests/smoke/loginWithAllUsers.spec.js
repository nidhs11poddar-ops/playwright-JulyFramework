import {test, expect} from './../../fixture/fixture.js'


import myAllUsers from '../../testdata/allUsers.json'

for (const user of myAllUsers){
    test(`login with user: ${user.id}`, async ({page, loginPage})=> {
     /**
    * @param {import('@playwright/test').Page} page
    */

    await page.goto('/login')
    
    await loginPage.usernameField.fill(user.username);
    await loginPage.passwordField.fill(user.password);
    await loginPage.signInButton.click();
    expect( await loginPage.getErrorMessage()).toBe(user.message)


});
}