const cartPage = require('./cart.page');
const checkoutPage = require('./checkout.page');
const loginPage = require('./login.page');
const productsPage = require('./products.page');
const overviewCheckoutPage = require('./overview-checkout.page');
const completeCheckoutPage = require('./complete-checkout.page');

const pages = {
  login: loginPage,
  cart: cartPage,
  checkout: checkoutPage,
  products: productsPage,
  overview: overviewCheckoutPage,
  complete: completeCheckoutPage,
};

module.exports = {
  loginPage,
  productsPage,
  cartPage,
  checkoutPage,
  overviewCheckoutPage,
  completeCheckoutPage,
  pages,
};
