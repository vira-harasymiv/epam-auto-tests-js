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

  // Buttons of the checkout page
  get buttons() {
    return {
      continue: $('#continue'),
      cancel: $('#cancel'),
    };
  }

  /**
   * Fills in the checkout form.
   * @param {string} firstName
   * @param {string} lastName
   * @param {string} zipCode
   * @returns {Promise<void>}
   */
  async fillCheckoutForm(firstName, lastName, zipCode) {
    await this.checkoutForm.inputs('firstName').setValue(firstName);
    await this.checkoutForm.inputs('lastName').setValue(lastName);
    await this.checkoutForm.inputs('zipCode').setValue(zipCode);
  }
}

module.exports = new CheckoutPage();
