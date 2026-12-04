const BaseComponent = require('../common/base.component');

class SecondaryHeaderComponent extends BaseComponent {
  constructor() {
    super('[data-test="secondary-header"]');
  }

  // Dropdown for sorting products
  get sortDropdown() {
    return this.rootEl.$('[data-test="product-sort-container"]');
  }
}

module.exports = SecondaryHeaderComponent;
