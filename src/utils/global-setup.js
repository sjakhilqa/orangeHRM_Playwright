import { chromium } from '@playwright/test';
import { LoginPage} from '../pages/login.js';
import { credentials } from '../data/loginData.js';
async function globalSetup() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  // Use your Page Object to login
  const login = new LoginPage(page);
  await login.goto();
  await login.login(credentials.validUser.username, credentials.validUser.password);

  // Save cookies + localStorage to file
  await page.context().storageState({ path: 'storageState.json' });

  await browser.close();
}

export default globalSetup;
