const BaseComponent = require('../common/base.component');

class CartListComponent extends BaseComponent {
  constructor() {
    super('.cart_list');
  }

  // Names of the items in the cart
  get cartItemNames() {
    return this.rootEl.$$('[data-test="inventory-item-name"]');
  }
}

module.exports = CartListComponent;
