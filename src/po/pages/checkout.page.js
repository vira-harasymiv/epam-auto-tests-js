const {
  HeaderComponent,
  CheckoutSecondaryHeaderComponent,
  CheckoutFormComponent,
} = require('../components');
const BasePage = require('./base.page');

class CheckoutPage extends BasePage {
  constructor() {
    super('/checkout-step-one.html');
    this.header = new HeaderComponent();
    this.secondaryHeader = new CheckoutSecondaryHeaderComponent();
    this.checkoutForm = new CheckoutFormComponent();
  }

  buttons(name) {
    const selectors = {
      continue: '#continue',
      cancel: '#cancel',
    };
    return $(selectors[name.toLowerCase()]);
  }

  async clickContinue() {
    await this.buttons('continue').click();
  }

  async fillCheckoutForm(firstName, lastName, zipCode) {
    await this.checkoutForm.inputs('firstName').setValue(firstName);
    await this.checkoutForm.inputs('lastName').setValue(lastName);
    await this.checkoutForm.inputs('zipCode').setValue(zipCode);
  }
}

module.exports = new CheckoutPage();
