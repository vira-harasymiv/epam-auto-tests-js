const BasePage = require('./base.page');
const { LoginFormComponent } = require('../components');

class LoginPage extends BasePage {
  constructor() {
    super('/');
    this.loginForm = new LoginFormComponent();
  }

  // Buttons of the login page
  get buttons() {
    return this.loginForm.buttons;
  }
}

module.exports = new LoginPage();
