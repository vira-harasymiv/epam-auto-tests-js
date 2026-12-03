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
      username: '#user-name',
      password: '#password',
    };
    return this.rootEl.$(selectors[name.toLowerCase()]);
  }

  get loginBtn() {
    return this.rootEl.$('#login-button');
  }

  fillInputField(fieldName, value) {
    return this.inputs(fieldName.toLowerCase()).setValue(value);
  }
}

module.exports = LoginFormComponent;
