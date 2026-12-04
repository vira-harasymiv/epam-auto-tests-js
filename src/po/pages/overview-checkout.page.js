const {
  HeaderComponent,
  CheckOutListComponent,
  SummaryInfoComponent,
} = require('../components');
const BasePage = require('./base.page');

class OverviewCheckoutPage extends BasePage {
  constructor() {
    super('/checkout-step-two.html');
    this.header = new HeaderComponent();
    this.checkoutList = new CheckOutListComponent();
    this.summaryInfo = new SummaryInfoComponent();
  }

  // Buttons of the overview page
  get buttons() {
    return this.summaryInfo.buttons;
  }

  // Gets names of the products on the overview page.
  getCheckoutProducts() {
    return this.checkoutList.names.map((name) => name.getText());
  }

  // Gets the items total price
  async getTotalPrice() {
    const text = await this.summaryInfo.totalPrice.getText();
    return text.replace('Item total: $', '');
  }
}

module.exports = new OverviewCheckoutPage();
