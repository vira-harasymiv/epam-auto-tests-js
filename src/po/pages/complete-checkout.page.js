const {
  HeaderComponent,
  CheckoutContainerComponent,
} = require('../components');

const BasePage = require('./base.page');

class CompleteCheckoutPage extends BasePage {
  constructor() {
    super('/checkout-complete.html');
    this.header = new HeaderComponent();
    this.checkoutContainer = new CheckoutContainerComponent();
  }
}

module.exports = new CompleteCheckoutPage();
