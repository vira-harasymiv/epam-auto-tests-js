const BaseComponent = require('../common/base.component');

class CheckOutListComponent extends BaseComponent {
  constructor() {
    super('[data-test="cart-list"]');
  }

  // Names of the items on the overview page
  get names() {
    return this.rootEl.$$('[data-test="inventory-item-name"]');
  }
}

module.exports = CheckOutListComponent;
