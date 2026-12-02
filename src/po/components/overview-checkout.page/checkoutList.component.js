const BaseComponent = require('../common/base.component');

class CheckOutListComponent extends BaseComponent {
  constructor() {
    super('[data-test="cart-list"]');
  }

  get names() {
    return this.rootEl.$$('[data-test="inventory-item-name"]');
  }

  get descriptions() {
    return this.rootEl.$$('[data-test="inventory-item-desc"]');
  }

  get prices() {
    return this.rootEl.$$('[data-test="inventory-item-price"]');
  }
}

module.exports = CheckOutListComponent;
