const BaseComponent = require('../common/base.component');

class SecondaryHeaderComponent extends BaseComponent {
  constructor() {
    super('[data-test="secondary-header"]');
  }

  get title() {
    return this.rootEl.$('[data-test="title"]');
  }

  get sortDropdown() {
    return this.rootEl.$('[data-test="product-sort-container"]');
  }
}

module.exports = SecondaryHeaderComponent;
