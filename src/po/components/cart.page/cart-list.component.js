const BaseComponent = require('../common/base.component');

class CartListComponent extends BaseComponent {
  constructor() {
    super('.cart_list');
  }

  get cartItemNames() {
    return this.rootEl.$$('[data-test="inventory-item-name"]');
  }

  get cartItemDescriptions() {
    return this.rootEl.$$('[data-test="inventory-item-desc"]');
  }

  get cartItemPrices() {
    return this.rootEl.$$('[data-test="inventory-item-price"]');
  }
}

module.exports = CartListComponent;
