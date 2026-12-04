const BaseComponent = require('../common/base.component');

class ProductsListComponent extends BaseComponent {
  constructor() {
    super('.inventory_list');
  }

  // Names of the products
  get names() {
    return this.rootEl.$$('div.inventory_item_name');
  }

  // Prices of the products
  get prices() {
    return this.rootEl.$$('[data-test="inventory-item-price"]');
  }

  // "Add to cart" buttons of the products
  get addToCartBtns() {
    return this.rootEl.$$('[data-test^="add-to-cart"]');
  }
}

module.exports = ProductsListComponent;
