const BaseComponent = require('./base.component');

class HeaderComponent extends BaseComponent {
  constructor() {
    super('//header');
  }

  // Number of items shown near the cart icon
  get cartBadge() {
    return this.rootEl.$('//*[@data-test="shopping-cart-badge"]');
  }

  // Cart icon link
  get cartLink() {
    return this.rootEl.$('//*[@data-test="shopping-cart-link"]');
  }

  // Open the cart
  openCart() {
    return this.cartLink.click();
  }
}

module.exports = HeaderComponent;
