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

  async getCheckoutProducts() {
    const names = await this.checkoutList.names.map(
      async (name) => await name.getText(),
    );
    return names;
  }

  async clickFinish() {
    await this.summaryInfo.buttons('finish').click();
  }

  async getTotalPrice() {
    const text = await this.summaryInfo.totalPrice.getText();
    return text.replace('Item total: $', '');
  }
}

module.exports = new OverviewCheckoutPage();
