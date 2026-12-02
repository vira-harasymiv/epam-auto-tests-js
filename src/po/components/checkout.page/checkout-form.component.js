const BaseComponent = require('../common/base.component');

class CheckoutFormComponent extends BaseComponent {
  constructor() {
    super('form[aria-label="Checkout information"]');
  }

  /**
   * @param {'firstName | 'lastName' | 'zipCode'} name
   * @returns input selector of the checkout form
   */
  inputs(name) {
    const selectors = {
      firstName: '#first-name',
      lastName: '#last-name',
      zipCode: '#postal-code',
    };
    return this.rootEl.$(selectors[name]);
  }
}

module.exports = CheckoutFormComponent;
