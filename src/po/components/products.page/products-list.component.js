const BaseComponent = require('../common/base.component');

class ProductsListComponent extends BaseComponent {
  constructor() {
    super('.inventory_list');
  }

  get images() {
    return this.rootEl.$$('div.inventory_item_img');
  }

  get names() {
    return this.rootEl.$$('div.inventory_item_name ');
  }

  get descriptions() {
    return this.rootEl.$$('[data-test="inventory-item-description"]');
  }

  get prices() {
    return this.rootEl.$$('[data-test="inventory-item-price"]');
  }

  get addToCartBtns() {
    return this.rootEl.$$('[data-test^="add-to-cart"]');
  }
}

module.exports = ProductsListComponent;
