const BaseComponent = require('../common/base.component');

class LoginFormComponent extends BaseComponent {
  constructor() {
    super('.login_wrapper-inner');
  }

  /**
   * Finds an input of the login form.
   * @param {'username' | 'password'} name - input name (case-insensitive)
   * @returns {WebdriverIO.Element} input element
   */
  inputs(name) {
    const selectors = {
      username: '#user-name',
      password: '#password',
    };
    return this.rootEl.$(selectors[name.toLowerCase()]);
  }

  // Buttons of the login form
  get buttons() {
    return {
      login: this.rootEl.$('#login-button'),
    };
  }

  /**
   * Types a value into an input of the login form.
   * @param {string} fieldName - input name
   * @param {string} value - text to enter
   * @returns {Promise<void>}
   */
  fillInputField(fieldName, value) {
    return this.inputs(fieldName).setValue(value);
  }
}

module.exports = LoginFormComponent;
