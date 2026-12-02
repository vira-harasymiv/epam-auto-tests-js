const { loginPage, productsPage } = require('../po/pages');

const { users, password } = require('./testData/users');

const openedUrlContainsText = require('../config/utils/expect.helpers');

const allure = require('@wdio/allure-reporter');

describe('Login page: positive tests', () => {
  beforeEach(async () => {
    allure.addStep('1. Open Login page');
    await loginPage.open();
  });

  for (const user of users) {
    it(`${user} should be able to login`, async () => {
      allure.addStep(
        `2. Fill in the login form using credential of ${user} and click on the Login btn`,
      );
      await loginPage.loginAs(user, password);
      allure.addStep('3. Check if the Products page is shown');
      productsPage.waitForLoaded();
      await openedUrlContainsText('inventory.html');
    });
  }
});
