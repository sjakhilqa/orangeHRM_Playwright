export class LoginPage{

    constructor(page){
        this.page = page;
        this.usernameInput = '//input[@name="username"]';
        this.passwordInput = '//input[@placeholder="Password"]';
        this.loginBtn = '//button[normalize-space()="Login"]';
    }


    async navigateToLogin(){
        await this.page.goto('/auth/login')
    }

    async loginValidUser(Username,Password){
       await this.page.locator(this.usernameInput).fill(Username)
       await this.page.locator(this.passwordInput).fill(Password);
       await this.page.locator(this.loginBtn).click();
    }
}