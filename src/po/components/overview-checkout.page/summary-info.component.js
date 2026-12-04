const BaseComponent = require('../common/base.component');

class SummaryInfoComponent extends BaseComponent {
  constructor() {
    super('.summary_info');
  }

  // Items total label
  get totalPrice() {
    return this.rootEl.$('[data-test="subtotal-label"]');
  }

  // Buttons of the overview page
  get buttons() {
    return {
      cancel: this.rootEl.$('#cancel'),
      finish: this.rootEl.$('#finish'),
    };
  }
}

module.exports = SummaryInfoComponent;
