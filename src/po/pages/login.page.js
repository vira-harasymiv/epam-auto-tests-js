const BasePage = require('./base.page');
const { LoginFormComponent } = require('../components');

class LoginPage extends BasePage {
  constructor() {
    super('/');
    this.loginForm = new LoginFormComponent();
  }
}

module.exports = new LoginPage();
