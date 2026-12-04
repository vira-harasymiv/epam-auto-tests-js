const BaseComponent = require('../common/base.component');

class CheckoutContainerComponent extends BaseComponent {
  constructor() {
    super('[data-test="checkout-complete-container"]');
  }

  // Locator of the success text
  get successText() {
    return this.rootEl.$('[data-test="complete-header"]');
  }
}

module.exports = CheckoutContainerComponent;
