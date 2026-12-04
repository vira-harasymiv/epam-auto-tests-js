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

  /**
   * Sorts products using the dropdown.
   * @param {'Price (low to high)' | 'Price (high to low)' | 'Name (A to Z)' | 'Name (Z to A)'} value - sort option
   * @returns {Promise<void>}
   */
  async sort(value) {
    const options = {
      'Price (low to high)': 'lohi',
      'Price (high to low)': 'hilo',
      'Name (A to Z)': 'az',
      'Name (Z to A)': 'za',
    };
    const attribute = options[value];
    if (!attribute) throw new Error(`Unknown sort option: ${value}`);

    await this.secondaryHeader.sortDropdown.selectByAttribute(
      'value',
      attribute,
    );
  }

  // Gets prices of all products as array of numbers
  getPricesList() {
    return this.productsList.prices.map(async (price) =>
      Number((await price.getText()).replace('$', '')),
    );
  }

  // Sums prices of all products.
  async getSumOfAllItems() {
    const prices = await this.getPricesList();
    const sum = prices.reduce((acc, curr) => acc + curr, 0);
    return sum.toFixed(2);
  }

  // Gets names of all products.
  getProductNames() {
    return this.productsList.names.map((name) => name.getText());
  }

  // Clicks "Add to cart" for every product, one by one.
  async addAllItemsToCart() {
    const buttons = await this.productsList.addToCartBtns;
    for (const button of buttons) {
      await button.click();
    }
  }
}

module.exports = new ProductsPage();
