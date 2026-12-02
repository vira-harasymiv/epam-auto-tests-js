const BasePage = require('./base.page');
const { LoginFormComponent } = require('../components');

class LoginPage extends BasePage {
  constructor() {
    super('/');
    this.loginForm = new LoginFormComponent();
  }

  async loginAs(userName, password) {
    await this.open();
    await this.loginForm.inputs('userName').setValue(userName);
    await this.loginForm.inputs('password').setValue(password);
    await this.loginForm.loginBtn.click();
  }
}

module.exports = new LoginPage();
