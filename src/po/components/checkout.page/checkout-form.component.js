const BaseComponent = require('../common/base.component');

class CheckoutFormComponent extends BaseComponent {
  constructor() {
    super('form[aria-label="Checkout information"]');
  }

  /**
   * Finds an input of the checkout form.
   * @param {'firstName' | 'lastName' | 'zipCode'} name - input name
   * @returns {WebdriverIO.Element} input element
   */
  inputs(name) {
    const selectors = {
      firstName: '#first-name',
      lastName: '#last-name',
      zipCode: '#postal-code',
    };
    return this.rootEl.$(selectors[name]);
  }

  // Validation error shown under the form
  get errorText() {
    return this.rootEl.$('[data-test="error"]');
  }
}

module.exports = CheckoutFormComponent;
