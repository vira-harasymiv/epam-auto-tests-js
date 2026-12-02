const BaseComponent = require('../common/base.component');

class SummaryInfoComponent extends BaseComponent {
  constructor() {
    super('.summary_info');
  }

  get totalPrice() {
    return this.rootEl.$('[data-test="subtotal-label"]');
  }

  /**
   * @param {'cancel' | 'finish'} name
   * @returns return button locator
   */
  buttons(name) {
    const selectors = {
      cancel: '#cancel',
      finish: '#finish',
    };
    return this.rootEl.$(selectors[name.toLowerCase()]);
  }
}

module.exports = SummaryInfoComponent;
