const { Then } = require('@wdio/cucumber-framework');
const { pages } = require('../po/pages');

// Check the URL of the page
Then('the {string} page should be opened', function (page) {
  const pageUrl = pages[page.toLowerCase()].url;
  return expect(browser).toHaveUrl(expect.stringContaining(pageUrl));
});

// Check the order of products for the selected sort option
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
      throw new Error(`"${option}" is not a valid sorting option!`);
  }
});

// Check that the cart badge shows the number of added products
Then(
  'the number of added products should appear near the cart icon',
  function () {
    return expect(pages.products.header.cartBadge).toHaveText(
      String(this.addedProducts.length),
    );
  },
);

// Check that the cart contains all added products
Then('all added products should appear in the cart', async function () {
  const productsInCart = await pages.cart.getCartItemNames();
  expect(productsInCart).toEqual(this.addedProducts);
});

// Check products and total price on the overview page
Then(
  'the user should see all added products with the correct total price',
  async function () {
    const checkoutProducts = await pages.overview.getCheckoutProducts();
    const checkoutSum = await pages.overview.getTotalPrice();
    expect.soft(checkoutProducts).toEqual(this.addedProducts);
    expect.soft(checkoutSum).toBe(this.priceOfAllItems);
  },
);

// Check the message on the "checkout complete" page
Then('the user should see the success message: {string}', function (message) {
  return expect
    .soft(pages.complete.checkoutContainer.successText)
    .toHaveText(message);
});

// Check the error messages of the checkout form
Then(
  'the user should see the error message: {string}',
  function (errorMessage) {
    return expect(pages.checkout.checkoutForm.errorText).toHaveText(
      errorMessage,
    );
  },
);

// Check that the cart icon has no items
Then('the cart should be empty', function () {
  return expect
    .soft(pages.complete.header.cartLink)
    .toHaveAttribute('aria-label', 'Cart, empty');
});
