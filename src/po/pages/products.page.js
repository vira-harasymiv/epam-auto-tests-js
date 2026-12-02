const BasePage = require('./base.page');
const {
  HeaderComponent,
  SecondaryHeaderComponent,
  ProductsListComponent,
} = require('../components');

class ProductsPage extends BasePage {
  constructor() {
    super('/inventory.html');
    this.header = new HeaderComponent();
    this.secondaryHeader = new SecondaryHeaderComponent();
    this.productsList = new ProductsListComponent();
  }

  async waitForLoaded() {
    await expect(this.secondaryHeader.title).toHaveText('Products');
  }

  async sortBy(value) {
    await this.secondaryHeader.sortDropdown.selectByAttribute('value', value);
  }

  async getPricesList() {
    const prices = await this.productsList.prices.map(async (price) =>
      Number((await price.getText()).replace('$', '')),
    );
    return prices;
  }

  async getSumOfAllItems() {
    const prices = await this.getPricesList();
    const sum = prices.reduce((acc, curr) => acc + curr, 0);
    return sum.toFixed(2);
  }

  async getProductNames() {
    const names = await this.productsList.names.map(
      async (name) => await name.getText(),
    );
    return names;
  }

  async addAllItemsToCart() {
    const buttons = await this.productsList.addToCartBtns;
    for (const button of buttons) {
      await button.click();
    }
  }

  async getItemsNumber() {
    const names = await this.productsList.names;
    return names.length.toString();
  }
}

module.exports = new ProductsPage();
