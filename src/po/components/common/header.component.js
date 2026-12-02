const BaseComponent = require('./base.component');

class HeaderComponent extends BaseComponent {
  constructor() {
    super('//header');
  }

  get burgerMenu() {
    return this.rootEl.$('//*[@id="react-burger-menu-btn"]');
  }

  get cartBadge() {
    return this.rootEl.$('//*[@data-test="shopping-cart-badge"]');
  }

  get cartLink() {
    return this.rootEl.$('//*[@data-test="shopping-cart-link"]');
  }

  async openCart() {
    await this.cartLink.click();
  }
}

module.exports = HeaderComponent;
