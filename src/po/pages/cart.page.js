const BasePage = require('./base.page');
const { HeaderComponent, CartListComponent } = require('../components');

class CartPage extends BasePage {
  constructor() {
    super('/cart.html');
    this.header = new HeaderComponent();
    this.cartList = new CartListComponent();
  }

  get checkoutBtn() {
    return $('#checkout');
  }

  async clickCheckout() {
    await this.checkoutBtn.click();
  }

  async getCartItemNames() {
    const names = await this.cartList.cartItemNames.map(
      async (name) => await name.getText(),
    );
    return names;
  }
}

module.exports = new CartPage();
