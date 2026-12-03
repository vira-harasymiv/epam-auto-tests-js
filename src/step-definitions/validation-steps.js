const { Then } = require('@wdio/cucumber-framework');
const { pages } = require('../po/pages');

Then('the {string} page should be opened', function (page) {
  const pageUrl = pages[page.toLowerCase()].url;
  return expect(browser).toHaveUrl(expect.stringContaining(pageUrl));
});

Then('the products are sorted by {string}', async function (option) {
  const prices = await pages.products.getPricesList();
  const productNames = await pages.products.getProductNames();
  switch (option) {
    case 'Price (low to high)':
      return expect(prices).toEqual([...prices].sort((a, b) => a - b));
    case 'Price (high to low)':
      return expect(prices).toEqual([...prices].sort((a, b) => b - a));
    case 'Name (A to Z)':
      return expect(productNames).toEqual(
        [...productNames].sort((a, b) => a.localeCompare(b)),
      );
    case 'Name (Z to A)':
      return expect(productNames).toEqual(
        [...productNames].sort((a, b) => b.localeCompare(a)),
      );
    default:
      throw Error(`"${option}" is not a valid sorting option!`);
  }
});

Then(
  'the number of added products should appear near the cart icon',
  async function () {
    const expectedItemsNumber = String(this.addedProducts.length);
    await expect(pages.products.header.cartBadge).toHaveText(
      expectedItemsNumber,
    );
  },
);

Then('all added products should appear in the cart', async function () {
  const productsInCart = await pages.cart.getCartItemNames();
  expect(productsInCart).toEqual(this.addedProducts);
});
