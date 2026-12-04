const BasePage = require('./base.page');
const { HeaderComponent, CartListComponent } = require('../components');

class CartPage extends BasePage {
  constructor() {
    super('/cart.html');
    this.header = new HeaderComponent();
    this.cartList = new CartListComponent();
  }

  // Buttons of the cart page
  get buttons() {
    return {
      checkout: $('#checkout'),
    };
  }

  // Gets names of the items in the cart.
  getCartItemNames() {
    return this.cartList.cartItemNames.map((name) => name.getText());
  }
}

module.exports = new CartPage();
