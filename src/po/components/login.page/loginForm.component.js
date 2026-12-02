const BaseComponent = require('../common/base.component');

class LoginFormComponent extends BaseComponent {
  constructor() {
    super('.login_wrapper-inner');
  }

  /**
   * @param {'userName' | 'password'} name
   * @returns input locator of the login form
   */
  inputs(name) {
    const selectors = {
      userName: '#user-name',
      password: '#password',
    };
    return this.rootEl.$(selectors[name]);
  }

  get loginBtn() {
    return this.rootEl.$('#login-button');
  }
}

module.exports = LoginFormComponent;
