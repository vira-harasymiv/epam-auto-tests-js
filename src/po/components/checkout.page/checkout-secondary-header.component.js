const BaseComponent = require('../common/base.component');

class CheckoutSecondaryHeaderComponent extends BaseComponent {
  constructor() {
    super('[data-test="secondary-header"]');
  }

  // Page title
  get title() {
    return this.rootEl.$('[data-test="title"]');
  }
}

module.exports = CheckoutSecondaryHeaderComponent;
