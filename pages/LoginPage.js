import {BasePage} from './BasePage'

export class LoginPage extends BasePage{
     /**
    * @param {import('@playwright/test').Page} page
    */

     constructor(page)
     {
        super(page)
        this.page=page;
        this.usernameField=page.getByPlaceholder("Enter Email");
        this.passwordField=page.getByPlaceholder("Enter Password");
        this.signInButton=page.getByRole("button",{name:"Sign in"});
        this.newUserSignUp=page.getByText("New user? Signup",{exact:true});
        this.errorMessage=page.locator(".errorMessage");
     }

     async loginToApp(uname, pass){
       /*  await this.usernameField.fill(uname);
        await this.passwordField.fill(pass);
        await this.signInButton.click(); */

        await this.type(this.usernameField, uname);
        await this.type(this.passwordField,pass);
        await this.click(this.signInButton);
     }

     async clickOnNewUserSignUp()
     {
        //await this.newUserSignUp.click();
        await this.click(this.newUserSignUp);
     }

     async getErrorMessage()
     {
        //return await this.errorMessage.textContent();
       return await this.getText(this.errorMessage)
     }

}

