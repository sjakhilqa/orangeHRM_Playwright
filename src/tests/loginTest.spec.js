import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/login'
import { credentials } from '../data/loginData'

test('Logging in as valid user', async({page})=>{
    const loginpage = new LoginPage(page);
    await loginpage.navigateToLogin();
    await loginpage.loginValidUser(credentials.validUser.username,credentials.validUser.password);

})